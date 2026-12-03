# Lesson Standard

This standard applies to every lesson in Learn: Parts 1 to 4 and every country module. Instructor writes to it, and Sentry checks against it. The owner set it on 3 Dec 2026.

## Who the lessons are for

The reader is someone who wants to understand artillery and fire support as a system. They may be a beginner, and they may not be American. They learn **principles**, meaning what a thing is for, how it works and why it is built that way. An army is the **worked example**, not the subject.

## 1. Every lesson

- **Objective.** State it as a skill about the principle, in plain words: "After this lesson you can explain what a company fire support team does and why it travels with the infantry." Never "describe who is in a US Army FIST".
- **Intro.** Use two or three short sentences.
  1. Say what battlefield problem the lesson solves, in everyday words.
  2. Say which army is the worked example ("The US Army is the worked example.").
- **Title.** Name the idea, not the army's own label: "Fires Cells at Battalion and Brigade", not "BCT Fires Cell".
- **Abbreviations.** Write out every abbreviation the first time it appears in the intro and in each question, or use the plain words instead.

## 2. Every question

- **One idea per question,** in no more than about 30 words. Plain UK English.
- **The answer must be in the entry text** the question points to (`entryId`). Never use outside knowledge.
- **Wrong options are plausible but clearly wrong** to someone who read the entry. Do not use "all of the above", trick wording or two answers that are nearly the same.
- **`why` explains the principle** in one or two plain sentences, not just the fact.
- **No trivia.** Leave out specialty codes (13F, 0861), unit counts, course lengths, programme names, document numbers and years. Those stay in the entries. A number may be the answer only when the number is the point, for example "strikes now land within minutes instead of twenty".
- **Ask what it is for and why it is built that way, not what it is called.** Do: "Why does the observer travel with the infantry?" Don't: "Who commands a US Army company FIST?"

## 2a. How answering works (owner, 3 Dec 2026)

- **"Why" questions are multiple choice with three options:** one right answer and two plausible wrong ones (`options`, `answer: 0`, `why`). Keep the model answer in `a` as well. Nobody types an answer.
- **Wrong options must not be easy.** Use common misconceptions, half-truths, or something true in a different situation. Never use a joke option or one that is obviously off topic ("repair the radios"). Every wrong option must be clearly wrong according to the entry text.
- **Every multiple-choice question has a `hint`.** It nudges the learner towards the reasoning without giving the answer away, for example: "Think about where the team works: with the infantry, not with the guns." Do not repeat words from the right option.
- **What the learner sees:**
  - A wrong first pick greys out, the hint appears, and the learner tries again, with a link to read the entry.
  - Right on the second try counts towards the pass mark but comes back in Review.
  - Wrong twice: the right answer is shown.
  - In every case the `why` explains the right answer, so write `why` to teach the principle, not to repeat the option.

## 2b. Test ideas, not names; fewer questions are fine (owner, 3 Dec 2026)

- **Ask whether a general learner gains anything from the question.** If not, do not ask it. The focus is the learning and the takeaway, not the number of questions.
- **Never test a name.** That covers the names of roles, ranks, specialty codes, units, headquarters, agencies, systems, products, programmes, message formats, documents and acronyms. A name may appear in a question as context, never as the answer.
  - Not this: "Match each role to its job", "Which agency handles it?", "Which message is the fire mission?"
  - Do this: "Too many radar reports to act on: how is it solved?", "Why must the air strike and the artillery be coordinated?"
- **Do not test memorised sequences** (the five anti-jamming steps, a six-step cycle) unless the order itself is the lesson. Test the idea behind the order instead, for example "voice is the last resort".
- **Matching questions pair a problem or situation with what solves it, or a choice with what it gives**, not a name with a definition.
- **Retire rather than force.** Mark a weak question `"retired": true` in its slot. The app skips it in lessons, scoring and Review, and saved progress stays safe. A lesson needs at least one live question; two to five is normal.
- `node tools/check.mjs` warns per topic on questions that may test a name (`tools/name_recall.mjs`). Rewrite them, retire them, or mark them `"reviewed": "P35"` after a human has judged that they test an idea.

## 3. Levels: what each may ask

| Level | Name | Ask about | Comparing armies |
|---|---|---|---|
| 1 | Foundations | What a thing is and what job it does | Never |
| 2 | How it works | Steps in order; picking the right tool in a simple scenario | Never |
| 3 | Why it is built this way | Trade-offs: what a choice gains and what it costs | Guided only |
| 4 | Lessons and debate | What recent conflicts changed | Guided only |

**A guided comparison gives the learner both facts.** The question states what each army does, using facts from the entries, and asks the learner to reason about the difference. It never relies on the learner remembering the other army.

> Guided comparison, example: "US doctrine puts a fire support team with each company. Ukrainian units mostly do not: drones send video to command posts, where targets are approved. Why does Ukraine's approach make sense in its war?"

At most one guided comparison per lesson. It goes last, and it points to the other army's entry (`entryId`).

## 4. Country modules (Part 5)

- **Stay about that army (owner, 3 Dec 2026, P36).** Do not name another country in the question, the options or the `why`, unless it is part of that army's own story (for example, where it trains overseas). This replaces the earlier allowance for guided comparisons in country modules.
- **Adversaries and allies may be named when the relationship is true and publicly known** (owner, 3 Dec 2026), such as North Korea's deterrence aimed at US and South Korean forces. Mark such questions `"reviewedP36": true`.
- **Wrong options must never make false claims about real armies or their relationships.** Not: "Targets are passed to US forces for validation". Write wrong options about the method, not about other nations.

- Use the same levels and rules. Level 1 questions ask why this army organises or equips itself as it does, in principle terms, not facts from its press releases ("Why does Singapore put artillery and air strikes in one forward team?").
- A country module may compare with the US or a neighbour only at Level 3 or 4, and only as a guided comparison.
- Never ask learners about their own army or to type details of it (AGENT_RULES rule 2, L18).

## 5. Changing existing lessons

- **Rewrite questions in place.** Saved progress is keyed by `lessonId#questionNumber`, so never delete or reorder questions. New questions go at the end.
- **Do not change lesson ids.**
- Each rewrite goes through Sentry, which confirms every answer is supported by its entry and that `node tools/check.mjs` passes (its L37 warnings flag trivia, long questions and unguided comparisons).
