// Applies a lesson rewrite (tools/lesson_patches/<topic>.json) to src/content/lessons.js, following ops/LESSON_STANDARD.md.
// Usage: node tools/apply_lesson_patch.mjs tools/lesson_patches/<topic>.json
// Rules enforced: existing questions are rewritten in place (same slot, same type), never removed or reordered;
// new questions may only be added at the end; every entryId must exist; a new entryId is added to the lesson's entries.
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const file = root + 'src/content/lessons.js';
const { LESSONS } = await import(file);
const { APP_DATA } = await import(root + 'src/content/app_data.js');
const ids = new Set(APP_DATA.map((e) => e.id));
const patch = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let changed = 0, added = 0;
for (const [lid, p] of Object.entries(patch)) {
  const l = LESSONS.find((x) => x.id === lid);
  if (!l) throw new Error('No lesson ' + lid);
  if (p.exercises) {
    if (p.exercises.length < l.exercises.length) throw new Error(`${lid}: patch has ${p.exercises.length} questions, lesson has ${l.exercises.length}; never remove questions`);
    p.exercises.forEach((e, i) => {
      if (i < l.exercises.length && e.type !== l.exercises[i].type) throw new Error(`${lid}#${i}: type ${l.exercises[i].type} -> ${e.type}; keep the type in its slot`);
      if (!ids.has(e.entryId)) throw new Error(`${lid}#${i}: unknown entryId ${e.entryId}`);
      if (!l.entryIds.includes(e.entryId)) l.entryIds.push(e.entryId);
    });
    added += p.exercises.length - l.exercises.length;
    changed += Math.min(p.exercises.length, l.exercises.length);
    l.exercises = p.exercises;
  }
  for (const k of ['title', 'objective', 'intro']) if (p[k]) l[k] = p[k];
}
fs.writeFileSync(file, 'export const LESSONS = [\n' + LESSONS.map((l) => '  ' + JSON.stringify(l, null, 2).replace(/\n/g, '\n  ')).join(',\n') + '\n];\n');
console.log(`Lessons patched: ${Object.keys(patch).length}; questions rewritten in place: ${changed}; added at the end: ${added}`);
