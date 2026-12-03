// Flags lesson questions that test a name rather than an idea (owner rule P35, LESSON_STANDARD 2b).
// A name: an acronym, a capitalised organisation, role, system, programme or document title.
// Usage: node tools/name_recall.mjs [topic]   (prints lessonId#index, type and why it was flagged)
const root = new URL('..', import.meta.url).pathname;
const { LESSONS } = await import(root + 'src/content/lessons.js');
const NAMEY = /\b([A-Z]{2,}[A-Za-z0-9/-]*|AN\/[A-Z]+-\d+|[A-Z][a-z]+ (Center|Centre|Command|Detachment|Section|Platoon|Battery|Brigade|Division|Group|System|Tool|School|Board|Course|Company|Element|Cell|Team)s?)\b/;
const roleWords = /\b(officer|specialist|operator|sergeant|technician|marine|controller|observer|team|cell|section|platoon|centre|center|detachment|command|headquarters|agency|school|board|working group)\b/i;
const nameShare = (s) => { const w = String(s).split(/\s+/).filter(Boolean); if (!w.length) return 0; return w.filter((x) => /^[A-Z0-9][A-Za-z0-9/().'’-]*$/.test(x) && !/^(The|A|An|In|On|By|To|Of|And|Or|It|Its|Their|One|Two|Three|Four|Up|Down|Into|With)$/.test(x)).length / w.length; };
export function flags(e) {
  const out = [];
  if (e.type === 'match') {
    const left = (e.pairs || []).map((p) => p[0]);
    const namey = left.filter((x) => NAMEY.test(x) || nameShare(x) >= 0.5 || roleWords.test(x)).length;
    if (namey >= Math.ceil(left.length / 2)) out.push('match on names, roles or systems');
  }
  if (['choice', 'scenario'].includes(e.type) && Array.isArray(e.options)) {
    const a = String(e.options[e.answer || 0]);
    if (a.split(/\s+/).length <= 8 && (NAMEY.test(a) || nameShare(a) >= 0.5)) out.push('answer is a name');
    if (/^(Which|Who|Where) (unit|agency|element|team|system|organisation|headquarters|office|school)/i.test(String(e.q))) out.push('asks which named body');
  }
  return out;
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const topic = process.argv[2];
  let n = 0;
  for (const l of LESSONS) { if (topic && l.topic !== topic) continue; (l.exercises || []).forEach((e, i) => { const f = flags(e); if (f.length) { n++; console.log(`${l.id}#${i} [${e.type}] ${f.join('; ')} | ${String(e.q).slice(0, 90)}`); } }); }
  console.log(n + ' flagged');
}
