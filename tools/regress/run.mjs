// Fires Atlas regression suite (owner, 4 Dec 2026; owned by Engineer, Commander ensures).
// Renders the built public/app.js in jsdom, walks every main screen and fails on: a console error, stray code text
// ({ } or )} printed on screen, the L44 bug), a screen that does not render, or a broken interactive pattern
// (conflict tabs, Play the Flow, timelines, Sources and Related folds, What's New, Videos by army).
// Run after check.mjs on every change, before a preview and before a push to live.
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const here = path.dirname(new URL(import.meta.url).pathname);
const bundle = path.join(here, '.app.mjs');
fs.copyFileSync(path.join(here, '../../public/app.js'), bundle); // bare imports (react, lucide-react) resolve from this folder

const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: 'https://fires-atlas.test/?review', pretendToBeVisual: true });
const w = dom.window;
for (const k of ['window', 'document', 'navigator', 'localStorage', 'HTMLElement', 'Node', 'Element', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'MutationObserver', 'Event', 'MouseEvent', 'SVGElement']) { try { globalThis[k] = w[k]; } catch (e) { /* read-only */ } }
w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
w.matchMedia = globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
// Network: only /api/kind-words answers (one approved quote), so What Learners Say can be checked; everything else fails quietly.
globalThis.fetch = async (u) => (String(u).includes('/api/kind-words')
  ? { ok: true, json: async () => ({ words: [{ text: 'Regression sample quote.', credit: 'A learner', month: '2026-12', rating: 4.5 }], rating: { average: 4.6, count: 12 } }) }
  : { ok: false, json: async () => ({}) });
const errors = []; console.error = (...a) => errors.push(a.join(' ').slice(0, 300));

const fails = []; const passes = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => [...document.querySelectorAll(s)];
const main = () => document.querySelector('main');
const text = () => (main() ? main().textContent : '');
const btn = (t) => $('button').find((b) => b.textContent.trim().startsWith(t));
const click = async (t, ms = 120) => { const b = typeof t === 'string' ? btn(t) : t; if (!b) return false; b.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); await sleep(ms); return true; };
const check = (name, ok, detail = '') => (ok ? passes : fails).push(name + (ok || !detail ? '' : ' - ' + detail));
const stray = (where) => { const m = text().match(/.{0,25}(\)\}|[{}]).{0,15}/); check('no stray code on ' + where, !m, m && m[0]); };

await import(bundle); await sleep(300);
check('app renders', !!main(), 'no <main>');
await click('Gunner');

// 1. Every tab
for (const tab of ['Learn', 'World', 'Explore', 'Review', 'More']) { check(`tab ${tab} opens`, await click(tab), 'button missing'); stray(tab); }

// More order (owner, 4 Dec 2026)
await click('More');
{ const want = ["What's New", 'About Fires Atlas', 'Artillery in Context', 'Coming Next', 'Privacy'];
  const got = $('main button').map((b) => (b.querySelector('.font-semibold, .font-bold') || {}).textContent).filter((x) => want.includes(x));
  check('More order', JSON.stringify(got.slice(0, 5)) === JSON.stringify(want), got.join(', ')); }

// 2. Conflicts: every part opens; tabs when two sides; Play the Flow advances; takeaways; Sources fold; Related fold
await click('World'); await click('Conflicts');
const conflicts = $('main button').filter((b) => b.className.includes('rounded-xl')).map((b) => b.querySelector('div') && b.querySelector('div').textContent).filter(Boolean);
check('conflicts listed', conflicts.length >= 8, conflicts.length + ' found');
// Newest first (ongoing on top) and the Army filter narrows the list (owner, 4 Dec 2026)
{
  const { CONFLICTS } = await import('../../src/content/world.js');
  const end = (c) => c.to || '9999-12';
  const expected = CONFLICTS.slice().sort((a, b) => end(b).localeCompare(end(a)) || String(b.from).localeCompare(String(a.from))).map((c) => c.name).filter((n) => conflicts.includes(n));
  const iraqCard = $('main button').find((b) => /Iraq and Afghanistan/.test(b.textContent));
const sindoor = $('main button').find((b) => /Operation Sindoor/.test(b.textContent));
check('conflict cards show both flags', sindoor && sindoor.querySelectorAll('img').length >= 2, sindoor ? sindoor.querySelectorAll('img').length + ' flags' : 'no card');
const gazaCard = $('main button').find((b) => /^Gaza/.test(b.textContent));
check('non-state side shows the neutral icon', gazaCard && !!gazaCard.querySelector('[title="Non-state armed group"] svg'), 'no icon');
check('conflict card names the sides', iraqCard && /United States/.test(iraqCard.textContent) && /Singapore/.test(iraqCard.textContent) && /Insurgent Groups/.test(iraqCard.textContent), iraqCard ? iraqCard.textContent.slice(0, 120) : 'no card');
check('conflicts newest first', JSON.stringify(conflicts) === JSON.stringify(expected), conflicts.slice(0, 3).join(', '));
  const sel = $('main select')[0]; const opt = sel && [...sel.options].find((o) => o.textContent === 'Pakistan');
  if (opt) { sel.value = opt.value; sel.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep(120);
    const shown = $('main button').filter((b) => b.className.includes('rounded-xl')).map((b) => b.querySelector('div') && b.querySelector('div').textContent).filter(Boolean);
    check('conflict Army filter', shown.length >= 1 && shown.length < conflicts.length, shown.join(', '));
    sel.value = ''; sel.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep(120); }
  else check('conflict Army filter', false, 'no Army picker');
}
for (const name of conflicts) {
  await click('World'); await click('Conflicts'); await click(name);
  for (const b of $('main button[aria-expanded="true"]')) await click(b, 20); // start closed
  const parts = $('main button[aria-expanded]').map((b) => b.textContent.replace(/\d+$/, '').trim());
  check(`${name}: Timeline part`, parts.includes('Timeline'), parts.join(', '));
  check(`${name}: Key Takeaways part`, parts.some((p) => p.startsWith('Key Takeaways')), parts.join(', '));
  if (parts.includes('Forces and Systems')) {
    await click('Forces and Systems');
    const tabs = $('main [role="tablist"] button').length;
    check(`${name}: side tabs`, tabs >= 2, tabs + ' tabs');
    await click('Forces and Systems');
  }
  if (parts.includes('How Fires Were Used')) {
    await click('How Fires Were Used');
    const steps = $('main ol button[aria-current]').length;
    check(`${name}: flow steps`, steps >= 1, 'no steps');
    await click('How Fires Were Used');
  }
  await click('Timeline');
  const dates = $('main ol > li > div > button[aria-expanded]');
  check(`${name}: timeline dates`, dates.length >= 1, 'no dates');
  if (dates[0]) { await click(dates[0]); check(`${name}: timeline date opens with sources`, /\[\d+\]/.test(text()), 'no [n] markers'); }
  const src = btn('Sources ('); if (src) { await click(src); check(`${name}: Sources fold lists sources`, $('main li[id^="src-"]').length > 0, 'empty'); }
  for (const b of $('main button[aria-expanded="false"]')) await click(b, 20); // open everything
  stray('conflict ' + name);
  check(`${name}: Related fold`, !!btn('Related ('), 'missing');
}
// Related Conflicts (owner, 4 Dec 2026): Gaza links to Israel–Hezbollah and opens it
await click('World'); await click('Conflicts'); await click('Gaza');
check('Gaza has Related Conflicts', await click('Related Conflicts ('), 'no fold');
const hz = $('main button').find((b) => b.textContent === 'Israel–Hezbollah'); check('Related Conflicts links work', !!hz && (await click(hz)) && /Israel–Hezbollah/.test(($('main h1')[0] || {}).textContent || ''), 'link missing or broken');
// Play the Flow advances on its own
await click('World'); await click('Conflicts'); await click(conflicts[0]);
for (const b of $('main button[aria-expanded="true"]')) await click(b, 20);
if (await click('How Fires Were Used')) {
  const cur = () => ($('main button[aria-current="true"]')[0] || {}).textContent;
  const before = cur(); await click('Play the Flow'); await sleep(3800);
  check('Play the Flow advances', cur() && cur() !== before, before + ' -> ' + cur()); await click('Stop');
}

// 3. What's New: month chips, dates only, newest open with lines, entries by topic
await click('More'); await click("What's New");
check("What's New month chips", $('main [role=group] button').length >= 2, 'no chips');
const news = $('main ol > li');
check("What's New timeline dates", news.length >= 1, 'no dates');
check("What's New newest open with lines", news[0] && news[0].querySelectorAll('ul.list-disc > li').length >= 1, 'no lines');
stray("What's New");
// Coming Next (owner, 4 Dec 2026): reachable from More and from What's New; months as a timeline; items listed
await click('More'); check('More has Coming Next', await click('Coming Next'), 'no link');
check('Coming Next months', $('main ol > li').length >= 1, 'no months');
check('Coming Next items open', $('main ol > li ul > li').length >= 1, 'first month closed or empty');
stray('Coming Next');
// Feedback with Kind Words (owner, 4 Dec 2026): the consent box appears; front page shows approved words
await click('More'); await click('Feedback');
check('Feedback offers Kind Words', await click('Kind Words'), 'no chip');
const slider = $('main input[type="range"]')[0];
check('Kind Words rating slider', !!slider, 'no slider');
if (slider) { const set = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set; set.call(slider, '3.5'); slider.dispatchEvent(new w.Event('input', { bubbles: true })); slider.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep(80); }
check('Kind Words half-star rating', /3\.5 \/ 5/.test(text()), 'rating not set');
const em = $('main input[type="email"]')[0]; check('Feedback asks for name and email', !!em && !!$('main input[placeholder^="Your name"]')[0], 'missing');
if (em) { const set = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set; set.call(em, 'a@b.co'); em.dispatchEvent(new w.Event('input', { bubbles: true })); await sleep(80); }
check('Updates tick box after an email', $('main input[type="checkbox"]').length === 1, 'no tick box');
check('Purpose line shows with Kind Words', /We use your name only to credit kind words/.test(text()), 'no purpose line');
check('Feedback offers Privacy Request', await click('Privacy Request'), 'no chip');
check('Purpose line hidden for other kinds', !/We use your name only to credit kind words/.test(text()), 'still shown');
await click('More'); check('More has Privacy', await click('Privacy'), 'no link');
check('Privacy page explains keeping and requests', /Privacy Request/.test(text()) && /Kind words are kept for as long as we show them/.test(text()) && !/count visits/.test(text()), 'missing or old sections');
stray('Privacy');
stray('Feedback');
await click('More'); await click('About Fires Atlas');
check('What Learners Say on the front page', /What Learners Say/.test(text()) && /Regression sample quote/.test(text()) && /4\.6/.test(text()) && /from 12 learners/.test(text()), 'not shown');

// 4. Entries: open several, Sources and Related folds work
await click('Explore'); await click('All Entries');
const inp = $('main input')[0]; const setVal = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set;
for (const q of ['Paladin', 'Smerch', 'TPQ-53', 'Huntsman', 'Fuji']) {
  await click('Explore'); await click('All Entries');
  const box = $('main input')[0]; if (!box) break; setVal.call(box, q); box.dispatchEvent(new w.Event('input', { bubbles: true })); await sleep(150);
  const tile = $('main button').filter((b) => b.className.includes('rounded-xl') && b.textContent.length > 40)[0];
  if (!tile) { check(`entry search "${q}"`, false, 'no result'); continue; }
  await click(tile, 150);
  const s = btn('Sources ('); check(`entry "${q}": Sources fold`, !!s, 'missing'); if (s) { await click(s); }
  stray('entry ' + q);
}

// 5. Glossary, Artillery in Context, Videos by army
await click('Explore'); await click('Glossary'); stray('Glossary');
await click('More'); if (await click('Artillery in Context')) { const h = $('main button').find((b) => /A Short History/.test(b.textContent)); if (h && !/Tap an era/.test(text())) await click(h, 150); stray('Artillery in Context'); check('Artillery in Context timeline', /Tap an era/.test(text()), 'no timeline'); }
await click('Explore'); await click('Videos');
const sel = $('main select')[0];
if (sel) for (const o of [...sel.options].filter((o) => o.value)) { sel.value = o.value; sel.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep(60); }
stray('Videos');
// Equipment in alphabetical order by the name shown, per country (owner, 4 Dec 2026)
if (sel) {
  const pickC = async (name) => { const o = [...sel.options].find((x) => x.textContent === name); if (o) { sel.value = o.value; sel.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep(80); } return !!o; };
  for (const c of ['Singapore', 'Ukraine', 'United States']) {
    if (!(await pickC(c))) continue;
    const names = $('main .grid > button .font-bold').map((b) => b.textContent);
    const sorted = names.slice().sort((a, b) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }));
    check(`Videos A to Z under ${c}`, JSON.stringify(names) === JSON.stringify(sorted), names.slice(0, 4).join(', '));
  }
}

check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
fs.rmSync(bundle, { force: true });
console.log(`Regression: ${passes.length} passed, ${fails.length} failed`);
fails.forEach((f) => console.log('FAIL ' + f));
process.exit(fails.length ? 1 : 0);
