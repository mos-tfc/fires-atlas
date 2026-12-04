// Fires Atlas content check. Run from the repository root:  node tools/check.mjs
// Loads the data in src/content/ (data only, no React) and checks it.
// Exit code 1 if any check fails, so agents and people can rely on it before a commit.
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../src/FiresAtlas.jsx', import.meta.url), 'utf8');
const CONTENT_MODULE = await import('../src/content/index.js');
const dataNames = Object.keys(CONTENT_MODULE);
// The equipment-name matcher lives in the app code, outside src/content/.
const a = src.indexOf('const KIT_STOP'), b = src.indexOf('function TermScope');
const kitCode = src.slice(a, b);

// kitCode is app code that reads the data by name, so pass the imported data in as arguments.
const D = new Function(...dataNames, kitCode + `
return { CONTENT, CHANGELOG, TOPICS, APP_DATA, GLOSSARY, LESSONS, DEVELOPMENTS, EQUIPMENT_LINKS, EQUIPMENT_SPECS,
  VIDEO_LINKS, VIDEO_META, RANGE_DATA, KILL_CHAINS, EXERCISES, REGIONS, CONFLICTS, ARMY_POINTS, OUTLINE_NAMES, LABEL_SIDES, kitAliases };`)(...dataNames.map((n) => CONTENT_MODULE[n]));

const fails = [], warns = [];
const fail = (m) => fails.push(m), warn = (m) => warns.push(m);
const asList = (x) => (Array.isArray(x) ? x : x ? [x] : []);
const ids = new Set(D.APP_DATA.map((e) => e.id));
const topics = new Set(D.TOPICS.map((t) => t.key));

// Entries
const seen = new Set();
for (const e of D.APP_DATA) {
  if (seen.has(e.id)) fail('Duplicate entry id: ' + e.id); seen.add(e.id);
  if (!topics.has(e.topic)) fail(`${e.id}: unknown topic ${e.topic}`);
  if (!['Confirmed', 'Reported', 'Analysis'].includes(e.confidence)) fail(`${e.id}: bad confidence ${e.confidence}`);
  for (const r of asList(e.relatedIds)) if (!ids.has(r)) fail(`${e.id}: relatedId ${r} does not exist`);
  for (const s of asList(e.sources)) {
    if (s.url && !/^https?:\/\//.test(s.url)) fail(`${e.id}: source URL is not a web address: ${s.url}`);
    else if (s.url && s.url.startsWith('http:')) warn(`${e.id}: source uses http (no secure version): ${s.url}`);
    if (s.url && /armypubs\.army\.mil\/epubs\/DR_pubs\/DR_a\/ARN\d+/i.test(s.url)) warn(`${e.id}: armypubs link, check the title matches (IDs are reused)`);
  }
  if (!asList(e.sources).some((s) => s.url) && e.confidence !== 'Analysis') warn(`${e.id}: ${e.confidence} with no linked source`);
}
// Lessons
let exercises = 0;
for (const l of D.LESSONS) {
  for (const id of l.entryIds) if (!ids.has(id)) fail(`Lesson ${l.id}: entry ${id} does not exist`);
  for (const x of asList(l.exercises)) {
    exercises++;
    if (x.entryId && !ids.has(x.entryId)) fail(`Lesson ${l.id}: exercise entry ${x.entryId} missing`);
    if (x.options && !(x.answer >= 0 && x.answer < x.options.length)) fail(`Lesson ${l.id}: exercise answer out of range: ${x.q}`);
  }
}
// Developments
for (const it of D.DEVELOPMENTS.items) for (const r of asList(it.relatedIds)) if (!ids.has(r)) fail(`${it.id}: relatedId ${r} missing`);
{ const devIds = new Set(D.DEVELOPMENTS.items.map((i) => i.id));
  for (const c of asList(D.DEVELOPMENTS.insights)) for (const p of asList(c.points)) {
    for (const r of asList(p.devIds)) if (!devIds.has(r)) fail(`Insights ${c.month}: news item ${r} missing`);
    for (const r of asList(p.entryIds)) if (!ids.has(r)) fail(`Insights ${c.month}: entry ${r} missing`);
  } }
// Ranges and kill chains point at real entries
for (const r of D.RANGE_DATA) if (!ids.has(r.id)) fail(`Range ${r.n}: entry ${r.id} missing`);
{ const seenC = new Set(); for (const c of D.KILL_CHAINS) { if (seenC.has(c.c)) fail(`Kill chain: more than one chain for ${c.c}; keep one general chain per army (L30)`); seenC.add(c.c); } }
for (const c of D.KILL_CHAINS) for (const s of c.steps) if (s.id && !ids.has(s.id)) fail(`Kill chain ${c.c}: step entry ${s.id} missing`);

// Exercises: entries exist, armies are armies in the app, every exercise has a linked source
const armies = new Set(D.APP_DATA.map((e) => e.country));
for (const x of asList(D.EXERCISES)) {
  for (const id of asList(x.entryIds)) if (!ids.has(id)) fail(`Exercise ${x.id}: entry ${id} missing`);
  for (const c of asList(x.armies)) if (!armies.has(c)) fail(`Exercise ${x.id}: "${c}" is not an army in the app (put it under "others")`);
  if (!asList(x.sources).some((s) => s.url)) fail(`Exercise ${x.id}: no linked source`);
}

// Equipment: every listed system must open from its card's title or text
const kits = new Map();
const kitIn = (kit, lines, where) => {
  const byAlias = {};
  asList(kit).forEach((k) => D.kitAliases(k.n).concat(asList(k.a)).forEach((x) => { if (!byAlias[x]) byAlias[x] = k; }));
  const names = Object.keys(byAlias).sort((x, y) => y.length - x.length);
  if (!names.length) return;
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
  const re = new RegExp('((?<![\\w/-])(?:' + names.map(esc).join('|') + '))(?=(?:s|’s|\'s)?(?![\\w/]))');
  const hit = new Set();
  lines.forEach((l) => String(l).split(re).forEach((c, i) => { if (i % 2 === 1 && byAlias[c]) hit.add(byAlias[c].n); }));
  asList(kit).forEach((k) => { kits.set(k.n, k); if (!hit.has(k.n)) warn(`${where}: equipment "${k.n}" not linked from title or text (add a short form in "a")`); });
};
for (const [id, kit] of Object.entries(D.EQUIPMENT_LINKS)) {
  const e = D.APP_DATA.find((x) => x.id === id);
  if (!e) { fail('EQUIPMENT_LINKS key with no entry: ' + id); continue; }
  kitIn(kit, [e.title, ...asList(e.what), ...asList(e.how), ...asList(e.why)], id);
}
for (const it of D.DEVELOPMENTS.items) if (asList(it.equipment).length) kitIn(it.equipment, [it.headline, ...asList(it.what), ...asList(it.soWhat)], it.id);
// Older items moved to 'Earlier developments' keep their equipment cards (and videos).
for (const it of asList(D.DEVELOPMENTS.archive)) if (asList(it.equipment).length) asList(it.equipment).forEach((k) => kits.set(k.n, k));

// Videos
const main = ['United States', 'Russia', 'South Korea', 'Ukraine', 'China', 'Japan', 'Australia', 'North Korea', 'Indonesia', 'Malaysia', 'Singapore', 'India'];
let clips = 0, live = 0;
const vids = new Set();
for (const [n, list] of Object.entries(D.VIDEO_LINKS)) {
  // P7 + P50: up to three general clips per equipment, plus up to two of each army's own (owner, 4 Dec 2026: more videos).
  const general = list.filter((c) => !c.army).length;
  if (general > 3) fail(`Videos: ${n} has ${general} general clips; keep at most three (P7)`);
  const perArmy = {}; list.filter((c) => c.army).forEach((c) => { perArmy[c.army] = (perArmy[c.army] || 0) + 1; });
  for (const [a, k] of Object.entries(perArmy)) if (k > 2) fail(`Videos: ${n} has ${k} clips for ${a}; keep at most two per army (P50)`);
  for (const c of list) if (c.lang && !c.en) fail(`Videos: ${n} clip ${c.v} is marked ${c.lang} but has no English title (en)`);
  if (!kits.has(n)) fail(`VIDEO_LINKS key "${n}" is not an equipment name`);
  for (const c of list) {
    clips++; if (c.ok) live++;
    if (!/^[\w-]{11}$/.test(c.v)) fail(`Video ${n}: bad YouTube id ${c.v}`);
    if (vids.has(n + c.v)) fail(`Video ${n}: duplicate ${c.v}`); vids.add(n + c.v);
    if (!c.t || !c.ch) fail(`Video ${n} ${c.v}: missing title or channel`);
  }
}
for (const n of kits.keys()) {
  const m = D.VIDEO_META[n];
  if (!m) { fail(`VIDEO_META missing for "${n}" (country, type, origin)`); continue; }
  if (!m.k || !m.o || !asList(m.c).length) fail(`VIDEO_META "${n}" incomplete`);
  if (asList(m.c).includes('Others')) fail(`VIDEO_META "${n}": name the country instead of "Others"`);
}
// Glossary
const terms = new Set();
for (const g of D.GLOSSARY) { if (terms.has(g.term)) fail('Duplicate glossary term: ' + g.term); terms.add(g.term); if (!g.plain) warn('Glossary term without a plain definition: ' + g.term); }

// Style: no own-force material, no intensifiers in entry text
const allText = D.APP_DATA.map((e) => [e.title, ...asList(e.what), ...asList(e.how), ...asList(e.why)].join(' ')).join('\n');
const hasSG = D.APP_DATA.some((e) => e.country === 'Singapore');
if (!hasSG && /\bSAF\b|Singapore Armed Forces|SAFTI|\bSAR\s?21\b|\bSingapore\b/.test(allText)) warn('Singapore reference before the Singapore module is loaded: hold it back until the owner’s open-source report is in (L18)');
for (const w of ['devastating', 'massive', 'incredibly', 'absolutely', 'game-chang']) if (new RegExp('\\b' + w, 'i').test(allText)) warn('Intensifier in entry text: ' + w);


// New-army research prompt must cover every data set exported by src/content/index.js (ops/research/PROMPT_COVERAGE.json).
{
  const cov = JSON.parse(fs.readFileSync(new URL('../ops/research/PROMPT_COVERAGE.json', import.meta.url), 'utf8'));
  for (const name of dataNames) if (!cov[name]) fail(`Data set ${name} is not in ops/research/PROMPT_COVERAGE.json: add a part to tools/new_country_prompt.mjs that asks for it, then list it there`);
}

// L35: one glossary entry per thing. A plural (CABs), a spelled-out form (Loitering munition for LM) or another
// spelling of an existing term must be an alias of that entry, never a second entry.
{
  const norm = (x) => String(x || '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[’']/g, '').replace(/[^a-z0-9\u0e00-\u0e7f\u0400-\u04ff]+/g, '');
  // A plural is an acronym with a lower-case s (CABs, PGMs) or an ordinary word ending in s; MLRS and TAIS are not plurals.
  const sing = (x) => { const s = String(x || '').trim(); const n = norm(s); return (/^[A-Z0-9/-]{2,}s$/.test(s) || /[a-z]{3,}s$/.test(s)) && !/ss$/.test(n) ? n.slice(0, -1) : n; };
  const owner = new Map();
  const claim = (key, g, how) => {
    if (!key) return;
    const prev = owner.get(key);
    if (prev && prev.term !== g.term) fail(`Glossary duplicate: "${g.term}" (${how}) is the same as "${prev.term}"; make one an alias of the other (L35)`);
    else owner.set(key, g);
  };
  for (const g of D.GLOSSARY) { claim(sing(g.term), g, 'term'); for (const a of g.aliases || []) claim(sing(a), g, 'alias ' + a); }
  for (const g of D.GLOSSARY) {
    const f = sing(g.full);
    if (f && f !== sing(g.term) && owner.has(f) && owner.get(f).term !== g.term) fail(`Glossary duplicate: "${g.term}" spells out as "${g.full}", which is already the entry "${owner.get(f).term}" (L35)`);
  }
}

// L36: a spelled-out form is a name, so every main word starts with a capital (Combined Arms Brigade, Precision-Guided
// Munition). Small words (and, of, for, the) stay lower case; text in brackets explains rather than names and is left alone.
{
  const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'into', 'of', 'on', 'or', 'per', 'the', 'to', 'via', 'with', 'dan', 'di', 'ke', 'dari', 'untuk', 'für', 'die', 'der', 'und', 'von', 'de', 'da', 'do', 'la', 'le']);
  for (const g of D.GLOSSARY) {
    if (!g.full || g.full.toLowerCase() === String(g.term).toLowerCase()) continue;
    const words = g.full.replace(/\([^)]*\)/g, ' ').split(/[\s/]+/).flatMap((w) => w.split('-')).map((w) => w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')).filter(Boolean);
    const bad = words.filter((w, i) => /^\p{Ll}/u.test(w) && !(i > 0 && SMALL.has(w)));
    if (bad.length) fail(`Glossary ${g.term}: spelled-out form "${g.full}" needs capitals on ${bad.join(', ')} (L36)`);
  }
}

// Glossary terms name the armies that use them (empty list = a general term); country topics need a flag.
{
  const armies = new Set((src.match(/const COUNTRY_COLOUR = \{([^}]*)\}/) || ['', ''])[1].match(/'[^']+'|[A-Z][a-z]+(?=:)/g).map((x) => x.replace(/'/g, '')));
  for (const g of D.GLOSSARY) {
    if (!Array.isArray(g.armies)) fail(`Glossary ${g.term}: no armies list (use [] for a general term)`);
    else for (const a of g.armies) if (!armies.has(a)) fail(`Glossary ${g.term}: unknown army "${a}"`);
  }
  const { FLAG_SVG } = await import('../src/content/flags.js');
  for (const tp of D.TOPICS) if (tp.country && !FLAG_SVG[tp.country]) fail(`Topic ${tp.key}: no flag for ${tp.country} in src/content/flags.js`);
}

// L34: armies that train together should have linked entries (Map > Linked Entries), so a learner can compare them.
{
  const byId = new Map(D.APP_DATA.map((e) => [e.id, e]));
  const linked = new Set();
  for (const e of D.APP_DATA) for (const r of e.relatedIds || []) {
    const o = byId.get(r);
    if (o && o.country && e.country && o.country !== e.country) linked.add([e.country, o.country].sort().join('|'));
  }
  const missing = new Map();
  for (const x of D.EXERCISES) {
    const a = x.armies || [];
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
      const k = [a[i], a[j]].sort().join('|');
      if (!linked.has(k)) missing.set(k, (missing.get(k) || []).concat(x.name));
    }
  }
  for (const [k, ex] of missing) warn(`Map: ${k.replace('|', ' and ')} train together (${[...new Set(ex)].join(', ')}) but have no linked entries (Liaison, L34)`);
}

// Owner preferences that a script can check (ops/OWNER_PREFERENCES.md).
{
  // P3: each army colour passes 3:1 on white and on the dark cards (#1e293b).
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const cc = (src.match(/const COUNTRY_COLOUR = \{([^}]*)\}/) || ['', ''])[1];
  for (const m of cc.matchAll(/'?([A-Za-z ]+)'?:\s*'(#[0-9a-fA-F]{6})'/g)) {
    const [, army, hex] = m;
    if (ratio(hex, '#ffffff') < 3 || ratio(hex, '#1e293b') < 3) fail(`Army colour ${army} ${hex} is below 3:1 on white or on the dark cards (P3)`);
  }
  // P5: country descriptions stay one short sentence, like China's.
  for (const tp of D.TOPICS) if (tp.country && String(tp.description || '').length > 260) fail(`Topic ${tp.key}: description is ${tp.description.length} characters; keep it to one sentence of about 250 (P5)`);
  // P6: official photo links need a title, publisher, year and link.
  for (const [n, sp] of Object.entries(D.EQUIPMENT_SPECS)) for (const x of (Array.isArray(sp.op) ? sp.op : [])) if (!x.url || !x.title || !x.publisher || !x.year) fail(`Specs ${n}: official photo link needs title, publisher, year and url (P6)`);
  // P40: no 'Compare …' lines in entries; comparison lives in Related and the Compare page.
  for (const e of D.APP_DATA) for (const [k, v] of Object.entries(e)) if (Array.isArray(v)) for (const x of v) if (typeof x === 'string' && /^Compare\b/.test(x)) fail(`Entry ${e.id}.${k}: remove the "Compare …" line (P40)`);
  // P38: an army's own figures for a shared system cite that army's own entry.
  const byId = new Map(D.APP_DATA.map((e) => [e.id, e]));
  for (const [n, sp] of Object.entries(D.EQUIPMENT_SPECS)) for (const [army, set] of Object.entries(sp.byArmy || {})) {
    // Either an entry of that army (src) or the army's own published sources (sources with links).
    if (set.src) {
      const src = byId.get(set.src);
      if (!src) fail(`Specs ${n} / ${army}: source entry ${set.src} not found (P38)`);
      else if (src.country !== army) fail(`Specs ${n} / ${army}: source entry ${set.src} belongs to ${src.country}, not ${army} (P38)`);
    } else if (!Array.isArray(set.sources) || !set.sources.length || set.sources.some((x) => !x.url)) fail(`Specs ${n} / ${army}: needs src (an entry of ${army}) or sources with links (P38)`);
    if (!Array.isArray(set.r) || !set.r.length) fail(`Specs ${n} / ${army}: no figures (P38)`);
  }
  // P27: every Ranges row is in a group the view shows.
  for (const r of D.RANGE_DATA) if (!['Guns', 'Mortars', 'Rockets and Missiles'].includes(r.k)) fail(`Range ${r.n}: group "${r.k}" is not shown; use Guns, Mortars, or Rockets and Missiles (P27)`);
  // P6: systems with neither an official photo nor an approved video.
  const same = {};
  const vs = (src.match(/const VIDEO_SAME = \{([^}]*)\}/) || ['', ''])[1];
  for (const m of vs.matchAll(/'([^']+)':\s*'([^']+)'/g)) same[m[1]] = m[2];
  const names = new Set(Object.values(D.EQUIPMENT_LINKS).flat().map((k) => k.n));
  const bare = [...names].filter((n) => {
    let sp = D.EQUIPMENT_SPECS[n]; if (sp && sp.same) sp = D.EQUIPMENT_SPECS[sp.same];
    const clips = (D.VIDEO_LINKS[n] || D.VIDEO_LINKS[same[n]] || []).filter((c) => c.ok);
    return !(sp && (sp.w || (sp.op && sp.op.length))) && !clips.length;
  });
  if (bare.length) warn(`${bare.length} systems have neither an official photo nor a video; Armourer looks for clips first (P6): ${bare.join(', ')}`);
}

// L37: lessons follow ops/LESSON_STANDARD.md. Warnings, one line per topic: trivia in questions (specialty codes,
// document numbers), questions over about 30 words, and other armies named in Level 1 or 2 questions (comparisons belong at Level 3+, guided).
{
  const ARMY_WORDS = { 'United States': /\b(US|U\.S\.|United States|American|USMC)\b/, Russia: /\bRussia/, 'South Korea': /\bSouth Korea|\bROK\b/, Ukraine: /\bUkrain/, China: /\bChin(a|ese)\b|\bPLA\b/, Japan: /\bJapan/, Australia: /\bAustralia/, 'North Korea': /\bNorth Korea/, Indonesia: /\bIndonesia/, Malaysia: /\bMalaysia/, Singapore: /\bSingapore/, India: /\bIndia\b|\bIndian\b/, Thailand: /\bThai/ };
  // Other nations have marines too (Indonesia, Thailand, South Korea): 'Marine Corps' alone is not the US (fixed 3 Dec 2026).
  for (const t of ['The Marine Corps, part of the Navy', 'Royal Thai Marine Corps', 'ROK Marine Corps']) if (ARMY_WORDS['United States'].test(t)) fail(`check.mjs: '${t}' wrongly read as the US army`);
  const TRIVIA = /\b1[0-9][A-Z]\b|\b0[0-9]{3}\b|\bMOS\b|\b(ATP|FM|JP|TC)\s?\d|\bAFSC\b/;
  const topicArmy = (tp) => (tp && tp.country) || 'United States';
  const byTopic = {};
  for (const l of D.LESSONS) {
    const tp = D.TOPICS.find((x) => x.key === l.topic);
    const own = topicArmy(tp);
    (l.exercises || []).filter((e) => !e.retired).forEach((e) => {
      const q = [e.situation || '', e.q || ''].join(' ');
      const r = (byTopic[l.topic] = byTopic[l.topic] || { trivia: 0, long: 0, compare: 0 });
      if (TRIVIA.test(q)) r.trivia++;
      if (String(e.q || '').split(/\s+/).length > 32) r.long++;
      if (l.level <= 2 && Object.entries(ARMY_WORDS).some(([army, re]) => army !== own && re.test(q))) r.compare++;
    });
  }
  // 'Why' questions are multiple choice with three options (one right, two plausible), and every multiple-choice question has a hint.
  const todo = {};
  const { flags: nameFlags } = await import('./name_recall.mjs');
  const names = {};
  for (const l of D.LESSONS) (l.exercises || []).forEach((e, i) => {
    if (e.retired) return;
    const where = l.id + '#' + i;
    if (!e.reviewed && nameFlags(e).length) names[l.topic] = (names[l.topic] || 0) + 1;
    if (Array.isArray(e.options)) {
      if (new Set(e.options).size !== e.options.length) fail(`${where}: two options are the same`);
      if (e.type === 'predict' && (e.options.length !== 3 || !(e.why || e.a))) fail(`${where}: a 'why' question needs exactly 3 options and an explanation`);
    }
    const r = (todo[l.topic] = todo[l.topic] || { typed: 0, nohint: 0 });
    if (e.type === 'predict' && !Array.isArray(e.options)) r.typed++;
    if (['choice', 'scenario', 'predict'].includes(e.type) && !e.hint) r.nohint++;
  });
  for (const [k, n] of Object.entries(names)) warn(`Lessons ${k}: ${n} questions may test a name rather than an idea; rewrite, retire, or mark reviewed (P35, tools/name_recall.mjs)`);
  // Fewer, better questions are fine (owner, 3 Dec 2026); a lesson still needs at least one, and usually two or three.
  for (const l of D.LESSONS) { const live = (l.exercises || []).filter((e) => !e.retired).length; if (!live) fail(`${l.id}: no live questions (P35)`); else if (live < 2) warn(`${l.id}: only one live question (P35)`); }
  for (const [k, r] of Object.entries(todo)) if (r.typed || r.nohint) warn(`Lessons ${k}: ${r.typed} 'why' questions still typed, ${r.nohint} multiple-choice questions without a hint (LESSON_STANDARD)`);
  // P36: a country module stays about its own army, in the question, the options and the explanation.
  const other = {};
  for (const l of D.LESSONS) {
    const tp = D.TOPICS.find((x) => x.key === l.topic);
    if (!tp || !tp.country) continue;
    (l.exercises || []).filter((e) => !e.retired && !e.reviewedP36).forEach((e) => {
      const txt = [e.situation, e.q, JSON.stringify(e.options || e.pairs || e.steps || ''), e.why, e.a].join(' ');
      if (Object.entries(ARMY_WORDS).some(([army, re]) => army !== tp.country && re.test(txt))) other[l.topic] = (other[l.topic] || 0) + 1;
    });
  }
  for (const [k, n] of Object.entries(other)) warn(`Lessons ${k}: ${n} questions bring in another army (P36)`);
  for (const [k, r] of Object.entries(byTopic)) if (r.trivia || r.long || r.compare)
    warn(`Lessons ${k}: ${r.trivia} with trivia codes, ${r.long} over 30 words, ${r.compare} naming another army at Level 1-2 (LESSON_STANDARD, L37)`);
}

// World tab: every army sits in a region, and every conflict lists entries that exist (owner, 3 Dec 2026).
{
  const inRegion = new Set(D.REGIONS.flatMap((r) => r.armies));
  for (const c of new Set(D.APP_DATA.map((e) => e.country))) if (c && c !== 'Others' && !inRegion.has(c)) fail(`World: ${c} has entries but no region in src/content/world.js`);
  // Cartographer (owner, 3 Dec 2026): every army is on the globe, with a dot, a name side, a zoom for its region,
  // and a country outline (or is knowingly too small to draw, like Singapore).
  const outline = new Set(JSON.parse(fs.readFileSync(new URL('../public/world-110m.json', import.meta.url), 'utf8')).objects.countries.geometries.map((g) => g.properties.name));
  const DOT_ONLY = ['Singapore'];
  for (const c of new Set(D.APP_DATA.map((e) => e.country))) {
    if (!c || c === 'Others') continue;
    if (!D.ARMY_POINTS[c]) fail(`Globe: ${c} has no dot (ARMY_POINTS in src/content/world.js) - Cartographer`);
    if (!D.LABEL_SIDES[c]) warn(`Globe: ${c} has no name side (LABEL_SIDES) - Cartographer`);
    if (!outline.has(D.OUTLINE_NAMES[c] || c) && !DOT_ONLY.includes(c)) fail(`Globe: no outline named "${D.OUTLINE_NAMES[c] || c}" in public/world-110m.json; set OUTLINE_NAMES or add to DOT_ONLY - Cartographer`);
  }
  for (const r of D.REGIONS) if (!r.centre || !r.zoom) fail(`Globe: region ${r.name} needs centre and zoom - Cartographer`);
  for (const cf of D.CONFLICTS) { const gone = cf.entries.filter((id) => !ids.has(id)); if (gone.length) warn(`World conflict ${cf.id}: entries not found: ${gone.join(', ')}`); }
}

// P47: every acronym in learner text is tappable. Letter-only acronyms (2+ capitals) must be a glossary term or alias,
// or an equipment name. Designations with digits (M109A6, PRC-152) are names, not acronyms. ops/ACRONYM_BACKLOG.json
// lists the ones already in the app on 3 Dec 2026 that still need a definition (Instructor works it down);
// any acronym not in it fails, so new content must add its glossary term in the same change (Designer checks, Commander ensures).
{
  const known = new Set(); D.GLOSSARY.forEach((g) => [g.term, ...(g.aliases || [])].forEach((k) => known.add(k)));
  const kitWords = new Set();
  const addKit = (n) => { kitWords.add(n); String(n).split(/[ /()]+/).forEach((w) => kitWords.add(w)); };
  Object.keys(D.EQUIPMENT_SPECS).forEach(addKit);
  Object.values(D.EQUIPMENT_LINKS).forEach((l) => l.forEach((k) => { addKit(k.n); (k.a || []).forEach(addKit); }));
  const NOT_TERMS = new Set(['US', 'UK', 'USA', 'EU', 'UN', 'SECRET', 'IMMEDIATE', 'FLASH', 'NEWS', 'OK', 'ID', 'OR', 'LAND', 'FIELD', 'CENTER', 'GROUP', 'GATEWAY', 'RED', 'MAX', 'SIMPLE', 'AUDIBLE', 'ROGUE', 'PIONEER', 'EYES', 'SHIELD', 'EUR', 'USD', 'KRW', 'IST', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVIII']);
  const backlog = new Set(JSON.parse(fs.readFileSync(new URL('../ops/ACRONYM_BACKLOG.json', import.meta.url), 'utf8')).acronyms);
  const texts = [];
  for (const e of D.APP_DATA) texts.push([e.id, [e.title, ...asList(e.what), ...asList(e.how), ...asList(e.why)].join(' ')]);
  for (const c of D.CONFLICTS) texts.push(['conflict ' + c.id, [c.blurb, ...Object.values(c.study || {}).flat().map((r) => (r.h || '') + ' ' + r.t)].join(' ')]);
  for (const d of D.DEVELOPMENTS.items) texts.push([d.id, [d.headline, ...asList(d.what), ...asList(d.soWhat)].join(' ')]);
  const unexplained = {};
  for (const [where, txt] of texts) for (const m of txt.matchAll(/\b[A-Z][A-Z]+(?:-[A-Z]+)*s?\b/g)) {
    const a = m[0], base = a.replace(/s$/, '');
    const after = txt.slice(m.index + a.length, m.index + a.length + 2), before = txt[m.index - 1] || '';
    if (/^[- ]?\d/.test(after) || before === '/' || before === '-') continue; // part of a designation (AN/TPQ-53, PHL-16, M1 HE)
    if (/\d/.test(a) || known.has(a) || known.has(base) || kitWords.has(a) || kitWords.has(base) || NOT_TERMS.has(a) || NOT_TERMS.has(base)) continue;
    if (backlog.has(base) || backlog.has(a)) continue;
    (unexplained[base] = unexplained[base] || []).push(where);
  }
  for (const [a, w] of Object.entries(unexplained)) fail(`Acronym "${a}" is not in the glossary (P47): add a glossary term in the same change - Instructor; Designer checks (${w.slice(0, 3).join(', ')})`);
  for (const a of backlog) if (known.has(a)) warn(`ACRONYM_BACKLOG: "${a}" is now in the glossary; remove it from ops/ACRONYM_BACKLOG.json`);
  if (backlog.size) warn(`${backlog.size} older acronyms still need glossary terms (ops/ACRONYM_BACKLOG.json) - Instructor`);
}

// P48: every system has a short type (s) shown in brackets after its first mention in learner text.
for (const [n, sp] of Object.entries(D.EQUIPMENT_SPECS)) {
  if (sp.same) continue;
  if (!sp.s) fail(`Specs ${n}: no short type "s" for the bracket after its name, e.g. "155mm Towed Howitzer" (P48) - Armourer`);
  else if (sp.s.split(' ').length > 5) warn(`Specs ${n}: short type "${sp.s}" is over five words (P48)`);
  if (sp.s && sp.s.split(/[ -]/).some((w, i) => /^[a-z]/.test(w) && !(i > 0 && ['and', 'or', 'of', 'for', 'on', 'with', 'to', 'a', 'an', 'the', 'in'].includes(w)))) fail(`Specs ${n}: short type "${sp.s}" must be in title case (P48)`);
}

// P49: an army's own name for a shared system belongs to an army that uses it.
for (const [n, sp] of Object.entries(D.EQUIPMENT_SPECS)) for (const army of Object.keys(sp.names || {})) {
  const users = asList((D.VIDEO_META[n] || {}).c);
  if (!users.includes(army)) fail(`Specs ${n}: names.${army} given, but ${army} is not listed as a user in VIDEO_META (P49) - Armourer`);
}

// P9 / P16 (owner, 4 Dec 2026: "align all"): every title, heading, label and glossary term in title case.
// Short joining words stay lower case unless first or after a colon. Units (mm, km) and designations (sUAS, M-code) are exempt.
{
  const SMALL = new Set(['and', 'or', 'of', 'for', 'on', 'with', 'to', 'a', 'an', 'the', 'in', 'at', 'by', 'per', 'via', 'from', 'into', 'vs', 'as', 'than', 'but', 'over', 'under', 'after', 'inside']);
  const EXEMPT = new Set(['sUAS', 'M-code']);
  const badWord = (s) => {
    const words = String(s).replace(/\([^)]*\)/g, ' ').split(/\s+/).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      const afterColon = i > 0 && /[:—]$/.test(words[i - 1]);
      const parts = words[i].replace(/^[“"‘(]+|[”"’),.;:?!]+$/g, '').split('-');
      for (let j = 0; j < parts.length; j++) {
        const p = parts[j];
        if (!/^[a-z]/.test(p) || /^(mm|km|kg|nm|m|x|s)$/.test(p) || /^[a-z]+[A-Z]/.test(p)) continue;
        if ((i > 0 || j > 0) && !afterColon && SMALL.has(p)) continue;
        return p;
      }
    }
    return null;
  };
  const need = (what, s) => { if (!s || /[฀-๿぀-鿿가-힯Ѐ-ӿ]/.test(s) || EXEMPT.has(s)) return; const w = badWord(s); if (w) fail(`Title case (P9): ${what} "${s}" - "${w}"`); };
  D.GLOSSARY.forEach((g) => { need('glossary term', g.term); if (!/[äöüàéèçñ]|Pendidikan|Doktrin/.test(g.full || '')) need('glossary full form', g.full); });
  D.APP_DATA.forEach((e) => need('entry title ' + e.id, e.title));
  D.LESSONS.forEach((l) => need('lesson title ' + l.id, l.title));
  D.TOPICS.forEach((t) => need('topic', t.name));
  (D.PARTS || []).forEach((p) => need('course part', p.title || p.name));
  D.CONFLICTS.forEach((c) => { need('conflict', c.name); asList((c.study || {}).takeaways).forEach((x) => need('takeaway', x.h));
    ['forces', 'how'].forEach((k) => asList((c.study || {})[k]).forEach((r) => { const m = /^([^:]{3,110}):\s/.exec(r.t); if (m) need(c.id + ' ' + k + ' heading', m[1]); })); });
  D.DEVELOPMENTS.items.forEach((d) => need('news headline ' + d.id, d.headline));
  asList(D.DEVELOPMENTS.insights).forEach((i) => asList(i.points).forEach((p) => need('insight', p.head)));
  asList((D.CONTEXT || {}).cards).forEach((c) => need('context card', c.title));
  // Headings written in the app code (h1-h3 and bold labels): fail on sentence case.
  for (const m of src.matchAll(/<h[1-3][^>]*>([A-Z][^<{]{2,60})<\/h[1-3]>|className=\{?[`'"][^`'"]*font-(?:bold|semibold)[^`'"]*[`'"]\}?>([A-Z][a-z][^<{]{2,50})</g)) {
    const txt = (m[1] || m[2]).trim();
    if (/[.!]$/.test(txt) || txt.split(' ').length > 7) continue; // sentences, not headings
    need('app heading', txt.replace(/[:?]\s*$/, ''));
  }
}

// P50: a clip tagged with an army shows that army's own version, so the army must use the system.
for (const [n, list] of Object.entries(D.VIDEO_LINKS)) for (const c of asList(list)) if (c.army) {
  const users = asList((D.VIDEO_META[n] || {}).c);
  if (!users.includes(c.army)) fail(`Video ${c.v} for ${n}: army "${c.army}" is not a listed user (P50) - Armourer`);
}

// P54 (owner, 4 Dec 2026): no contradictions in the app. Guards for the kinds found so far:
// 1. No fixed army count in app text (it goes stale as armies are added; use the live count or 'in this app').
// 2. A page that asks for name or email must not also tell people not to include personal information.
{
  const words = ['five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'];
  const textOnly = src.replace(/^\s*\/\/.*$/gm, '');
  for (const m of textOnly.matchAll(new RegExp('\\b(' + words.join('|') + ')\\s+(recent\\s+)?(armies|countries|conflicts)\\b|the (' + words.join('|') + ') in this app', 'gi')))
    fail(`Contradiction risk (P54): fixed count "${m[0]}" in app text; it goes stale as armies are added - Herald`);
  const fb = src.slice(src.indexOf('function FeedbackView'), src.indexOf('function FeedbackView') + 9000);
  if (/placeholder="(Your name|Email)/.test(fb) && /personal information/i.test(fb)) fail('Contradiction (P54): Feedback asks for name or email but tells people not to include personal information - Herald');
}

// P54: every app army with its own entry on a conflict is either a side that fought (parties) or a named observer
// that drew published lessons (observers), so the card, the Army filter and the entries agree (owner, 4 Dec 2026).
for (const cf of D.CONFLICTS) for (const id of asList(cf.entries)) {
  const e = D.APP_DATA.find((x) => x.id === id); if (!e || (e.country === 'United States' && e.force === 'Multiple')) continue;
  if (!asList(cf.parties).includes(e.country) && !asList(cf.observers).includes(e.country))
    fail(`Conflict ${cf.id}: entry ${id} is ${e.country}'s, but ${e.country} is neither in parties nor observers (P54) - Cartographer`);
}

// Case-study lines cite each page once.
for (const cf of D.CONFLICTS) for (const [k, rows] of Object.entries(cf.study || {})) asList(rows).forEach((r, i) => { const u = asList(r.s).map((s) => s.url); if (new Set(u).size !== u.length) fail(`Conflict ${cf.id} ${k} line ${i + 1}: the same source is cited twice`); });

// Every side on a conflict card shows a flag or, for a non-state armed group, the neutral icon (owner, 4 Dec 2026).
{
  const { FLAG_SVG } = await import('../src/content/flags.js');
  for (const cf of D.CONFLICTS) for (const p of asList(cf.parties)) if (!FLAG_SVG[p] && !asList(cf.nonState).includes(p)) fail(`Conflict ${cf.id}: ${p} has no flag in src/content/flags.js and is not listed as nonState - Cartographer`);
}

// Related conflicts point both ways, to conflicts that exist, each with a sourced sentence (owner, 4 Dec 2026).
for (const cf of D.CONFLICTS) for (const r of asList(cf.related)) {
  const other = D.CONFLICTS.find((c) => c.id === r.id);
  if (!other) fail(`Conflict ${cf.id}: related conflict ${r.id} does not exist`);
  else if (!asList(other.related).some((x) => x.id === cf.id)) fail(`Conflict ${cf.id}: related to ${r.id}, but ${r.id} does not link back`);
  if (!r.t || !asList(r.s).length) fail(`Conflict ${cf.id}: related link to ${r.id} needs a sentence and a source`);
}

// P56 (owner, 4 Dec 2026): every side named on a conflict card is supported in its case study:
// it appears in Forces and Systems, and in the Timeline or How Fires Were Used.
{
  const ALIAS = { 'United States': /United States|\bUS\b|U\.S\.|American/i, 'Insurgent Groups': /insurgent|Taliban/i, 'North Korea': /North Korea|KPA|DPRK/i, 'Hamas': /Hamas|Palestinian armed/i, 'Israel': /Israel|IDF/i };
  for (const cf of D.CONFLICTS) {
    const part = (k) => asList((cf.study || {})[k]).map((r) => (r.g || '') + ' ' + (r.h || '') + ' ' + r.t).join(' ');
    for (const p of asList(cf.parties)) {
      const re = ALIAS[p] || new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      if (!re.test(part('forces'))) fail(`Conflict ${cf.id}: ${p} is named on the card but missing from Forces and Systems (P56) - Cartographer`);
      if (!re.test(part('timeline')) && !re.test(part('how'))) fail(`Conflict ${cf.id}: ${p} is named on the card but missing from the Timeline and How Fires Were Used (P56) - Cartographer`);
    }
  }
}

// P44: What's New is dated. Every change row in a release with `updates` carries a date that has an update row,
// and the newest commit on the branch should not be later than the newest dated update (Herald adds it; Commander tracks).
{
  const dated = D.CHANGELOG.filter((r) => asList(r.updates).length);
  if (!dated.length) fail("What's New: no release has a dated `updates` list (P44) - Herald");
  for (const r of dated) {
    const days = new Set(r.updates.map((u) => u.date));
    for (const u of r.updates) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(u.date || '')) fail(`What's New ${r.version}: update date '${u.date}' is not YYYY-MM-DD (P44)`);
      if (!asList(u.items).length) fail(`What's New ${r.version} ${u.date}: update has no items (P44) - Herald`);
      for (const it of asList(u.items)) if (String(it).length > 200) warn(`What's New ${u.date}: item over 200 characters, split it into lines (P44): ${String(it).slice(0, 60)}…`);
    }
    const sorted = r.updates.map((u) => u.date).join() === r.updates.map((u) => u.date).sort().reverse().join();
    if (!sorted) fail(`What's New ${r.version}: updates must be newest first (P44)`);
    const undated = asList(r.changes).filter((c) => !c.date).length;
    if (undated) fail(`What's New ${r.version}: ${undated} change row(s) without a date (P44) - Herald`);
    const orphan = [...new Set(asList(r.changes).filter((c) => c.date && !days.has(c.date)).map((c) => c.date))];
    if (orphan.length) fail(`What's New ${r.version}: change dates with no update row: ${orphan.join(', ')} (P44) - Herald`);
  }
  const newest = dated.flatMap((r) => r.updates.map((u) => u.date)).sort().pop();
  const { spawnSync } = await import('node:child_process');
  const g = spawnSync('git', ['log', '-1', '--format=%cd', '--date=short', '--', 'src', 'public'], { cwd: new URL('..', import.meta.url).pathname, encoding: 'utf8' });
  const last = (g.stdout || '').trim();
  if (last && newest && last > newest) warn(`What's New: app changed on ${last} but the newest dated update is ${newest} (P44) - Herald adds a row before going live; Commander tracks`);
}

// L33: the site serves the committed public/app.js, so it must match a fresh build of src/.
{
  const { spawnSync } = await import('node:child_process');
  const os = await import('node:os');
  const path = await import('node:path');
  const root = new URL('..', import.meta.url).pathname;
  const tmp = path.join(os.tmpdir(), `fa-app-check-${process.pid}.js`);
  const r = spawnSync('bun', ['build', 'src/main.jsx', '--production', '--external', 'react', '--external', 'react-dom',
    '--external', 'lucide-react', '--outfile', tmp], { cwd: root, env: { ...process.env, NODE_ENV: 'production' }, encoding: 'utf8' });
  if (r.error) warn('Could not rebuild to check public/app.js (bun missing): run ./build.sh before publishing');
  else if (r.status !== 0) fail('The app does not build (L49): ' + String(r.stderr || r.stdout).split('\n').filter((l) => /error/i.test(l)).slice(0, 2).join(' | '));
  else {
    const fresh = fs.readFileSync(tmp), committed = fs.readFileSync(path.join(root, 'public/app.js'));
    if (!fresh.equals(committed)) fail('public/app.js is out of date with src/: run ./build.sh and commit public/app.js (L33)');
    fs.rmSync(tmp, { force: true });
  }
}

console.log(`Content ${D.CONTENT.version}: ${D.APP_DATA.length} entries, ${D.GLOSSARY.length} terms, ${D.LESSONS.length} lessons, ${exercises} exercises, ${D.TOPICS.length} topics`);
console.log(`Equipment ${kits.size} systems; videos ${clips} clips (${live} live, ${clips - live} pending)`);
warns.forEach((w) => console.log('WARN ' + w));
fails.forEach((f) => console.log('FAIL ' + f));
console.log(fails.length ? `${fails.length} failure(s)` : 'All checks passed' + (warns.length ? ` (${warns.length} warning(s))` : ''));
process.exit(fails.length ? 1 : 0);
