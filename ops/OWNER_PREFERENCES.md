# Owner Preferences

This file records every preference and decision the owner has given. **Commander** reads it at the start of every run. **Sentry** checks each change against it. Each agent's brief lists the items it owns.

When the owner gives a new preference:
1. Commander adds a row here in the same session.
2. Commander adds it to the owning agent's brief.
3. Where the preference can be checked by a script, the same change adds the check to `tools/check.mjs`.

A preference stays in force until the owner changes it. A change replaces the row: the date is updated and the reason stays one line.

| # | Preference | Since | Owner agent | Enforced by |
|---|---|---|---|---|
| **Look and layout** | | | | |
| P1 | The theme follows the reader's device (light or dark) until the reader chooses with the switch; "Follow my device setting" undoes a choice. | 3 Dec 2026 | Engineer | Engineer weekly review |
| P2 | Text passes 4.5:1 contrast and lines or dots 3:1, in both themes. The dark theme stays soft: a dark slate page, not near-black. | 3 Dec 2026 | Engineer | Engineer, Observer |
| P3 | Army colours each pass 3:1 on white and on the dark cards (#1e293b), no two armies look alike, and an army's name is always shown with its colour. | 3 Dec 2026 | Engineer | check.mjs (fails) |
| P4 | A country's real flag sits beside its name: Learn cards, the country page and its heading. | 3 Dec 2026 | Engineer | check.mjs (flag required) |
| P5 | Pages stay uncluttered, with China's page as the model. A country description is one sentence of about 250 characters at most. "Trains with" shows exercise names only, the newest three plus "+ N more". | 3 Dec 2026 | Recce (descriptions), Engineer (layout) | check.mjs (fails over 260) |
| P6 | An equipment card with no official photo shows a still from its first approved video, with a play button and a caption saying where it is from. With no video either, it points to the outside links. Clips for systems with neither come first. | 3 Dec 2026 | Armourer, Engineer | check.mjs (warns) |
| P7 | Videos: one Library tile per equipment with an "N videos" badge, and the card shows all its clips (at most three). New clips go in hidden (`ok: false`) until the owner approves them at `?review`. English or explanatory clips come first; non-English clips need `lang` and an English title. | 1 Dec 2026 | Armourer | check.mjs |
| P8 | Voice typing appears only on Ask and Feedback, with a privacy note, and never for lesson answers. | 3 Dec 2026 | Engineer | Engineer |
| P9 | Plain UK English, clinical tone, no intensifiers, and title case for every title and label. | Nov 2026 | All; Sentry checks | check.mjs (intensifiers), Sentry |
| P10 | The credit at the foot of every page reads "Curated by Ivan Toh" (the owner's choice, 3 Dec 2026; it replaces "ITCH"). Keep the front page's "Who it is for" line as the owner wrote it. The owner's name appears only in that credit and the README, never in commits, which use the noreply address. | 18 Nov and 3 Dec 2026 | Herald | Herald |
| P11 | Learn is the home section. Lessons show a time label per lesson only, with no totals or countdowns. | 24 Nov 2026 | Herald, Engineer | Observer |
| P12 | One force per country, its main army (`MAIN_ARMY`), in Compare and in the Library Force filter; the US keeps both the US Army and the USMC. | 1 and 3 Dec 2026 | Engineer | Engineer (new army wiring) |
| P39 | Visitor statistics: the site shows only the total visits, and only the true count from its own counter. Today, last 7 days and this month are for the owner only, on the password-protected /admin/stats page (same password as feedback). Never display figures that did not come from the app's own counter. Total visits counts each browser once per Singapore day (refreshes and page changes do not add). Unique visitors (each browser once, ever; started at 44 on 3 Dec 2026) is private, on /admin/stats. | 3 Dec 2026 | Engineer | Engineer |
| P40 | No "Compare the US…" (or any "Compare …") lines in Library entries. An entry explains its own army; comparison lives in the Related block (grouped by army) and the Compare page. Lessons compare armies only at Levels 3–4, with both facts in the question. | 3 Dec 2026 | Recce; Instructor | check.mjs (fails) |
| P41 | Review the front page after every learner-facing change: its descriptions, counts, headings and the What's New summary must match the app as it now is. | 3 Dec 2026 | Herald | Herald, each release |
| P42 | Navigation (bottom bar): Learn · World · Explore · Review · More. Learn holds the core course only (Parts 1–4), top to bottom: Start here, Continue learning, questions due, The Course, then Go deeper (World and Explore cards); no other tool cards on Learn. World holds four sections in this order: Armies (by region), Conflicts, Developments, Key Insights. Explore chips wrap into rows (no sideways scroll). Explore (was Library) opens on the tools in this order: Videos, Ranges, Kill Chain, Compare, Military Map, Glossary, Coverage, All Entries, two to a row (same order in the chip row); the entry list opens on topic and army groups, with filters folded. Review holds Questions (missed questions coming back) and Saved (bookmarks and notes). More, top to bottom: What's new, Artillery in Context, About, Feedback; then Settings (starting point first, dark theme, free study); then Your progress; total visits at the foot. Ask lives only in the top bar. First-visit choices read New to Artillery, Some Background, Gunner. This replaces the 23 Nov decision not to put the visual tools first. | 3 Dec 2026 | Engineer, Herald | check.mjs (army region), Observer |
| **Glossary** | | | | |
| P13 | Every term names the armies that use it (`armies`). It is General (`[]`) only if every army uses it the same way. | 3 Dec 2026 | Instructor | check.mjs (fails) |
| P14 | Glossary cards are closed until tapped (Open all / Close all), so the list stays short. | 3 Dec 2026 | Engineer | Observer |
| P15 | One entry per thing. Plurals, spelled-out forms and other spellings are aliases. An abbreviation that means different things in different armies gets one entry giving each meaning. | 3 Dec 2026 | Instructor | check.mjs L35 (fails) |
| P16 | Spelled-out forms are written as names, in title case (Combined Arms Brigade). Plain-word terms show no repeated line. | 3 Dec 2026 | Instructor | check.mjs L36 (fails) |
| **Lessons** | | | | |
| P17 | Lessons teach artillery and fire support principles to beginners. An army is the worked example, not the subject, and questions carry no trivia. See `ops/LESSON_STANDARD.md`. | 3 Dec 2026 | Instructor | check.mjs L37 (warns), Sentry |
| P18 | Comparisons between armies appear only at Level 3 or 4, and only guided: the question gives both armies' facts. This applies to country modules too. | 3 Dec 2026 | Instructor | check.mjs L37 (warns), Sentry |
| P19 | "Why" questions are multiple choice with three options and plausible wrong answers. Every multiple-choice question has a hint and allows a second try, and the explanation shows once the right answer is chosen. | 3 Dec 2026 | Instructor, Engineer | check.mjs (fails on bad options; warns on missing hints) |
| P20 | No questions about the learner's own force, and learners are never asked to type its details. | 18 Nov 2026 | Instructor | Sentry (L18) |
| P35 | Every Learn question must give a general learner a takeaway. Test ideas (purpose, reasons, cause and effect, trade-offs, what to do), never names of roles, codes, units, systems, programmes, formats or documents, and not memorised sequences. Fewer, better questions are fine: retire weak ones rather than force replacements. | 3 Dec 2026 | Instructor; Sentry checks | check.mjs (warns via tools/name_recall.mjs), LESSON_STANDARD 2b |
| P36 | A country module's questions stay about that army: no other country in the question, the options or the explanation, unless it is part of that army's own story (such as where it trains). Wrong options never make false claims about real armies or their relationships (for example, "targets are passed to US forces"). Adversaries and allies may be named when the relationship is true and publicly known (owner, 3 Dec 2026); such questions carry `reviewedP36`. | 3 Dec 2026 | Instructor; Sentry checks | check.mjs (warns), LESSON_STANDARD 4 |
| P37 | A glossary term tagged to one army is linked only on that army's cards; general terms link everywhere; with no army known, only general terms link. | 3 Dec 2026 | Engineer | termFits() in the app |
| P38 | Equipment figures follow the army that uses it: where an army publishes its own figures, its cards show them (`byArmy`), citing that army's entry; otherwise the original figures, with a note. Labels must not mislead (a road range is not a firing range). | 3 Dec 2026 | Armourer, Engineer | check.mjs (fails on a wrong source) |
| **Content and research** | | | | |
| P21 | Open sources only. Singapore content comes from public open sources (MINDEF and SAF releases, Parliament records, government sites, established press), never internal material, and with no speculation. | 1 Dec 2026 | Recce, Sentry | AGENT_RULES 1 and 2 |
| P22 | Official sources first, searched in the army's own language first. When an official source is found, rewrite the claim from it and drop "(reported)". | 26 Nov and 1 Dec 2026 | Recce, Armourer, Sentry | AGENT_RULES 12 |
| P23 | Every fact in a research report carries a word-for-word quote, and reports are checked with `tools/quote_check.py`. | 1 Dec 2026 | Recce, Sentry | quote_check.py |
| P24 | The monthly update runs at the end of the month (around the 28th). That month's Key Insights card is analysis only, with no recommendations to any army, and goes live only after the owner approves it. | 1 Dec 2026 | Recce | AGENT_RULES 13 |
| P25 | Developments puts the News tab first and Key Insights second, as one flat list, newest first, with filters. News about an army without a module goes under Others. | 19 and 26 Nov 2026 | Recce | Observer |
| P26 | Sensitive items are left out of research-based facts (such as Did You Know); only acceptable ones are used. | 1 Dec 2026 | Instructor, Recce | Sentry |
| P27 | Ranges take kilometre figures only from entries. The main weapon goes first, and the groups are Guns, Mortars, or Rockets and Missiles. | 2 Dec 2026 | Armourer | check.mjs (fails on an unknown group) |
| P28 | Every pair of armies that exercise together has linked entries, and exercise participant lists come from official releases. Liaison runs for every new army. | 2 Dec 2026 | Liaison | check.mjs L34 (warns) |
| P29 | Research runs through the Antigravity CLI in the main session. The owner is asked to paste prompts only when the CLI is down or they want Gemini Deep Research. | 1 Dec 2026 | Signaller, Commander | Commander |
| **Process** | | | | |
| P30 | A learner-facing change is shown first as a preview, and goes live after the owner says "approve". A change the owner asks for directly may go straight live. | 3 Dec 2026 | Commander | Commander |
| P31 | Cloud routines only check. Their tasks go to Commander through `ops/inbox/` on the branch `agent/checks`. | 2 Dec 2026 | Commander | Routine prompts |
| P32 | A new army follows every step in `ops/TEAM.md`, and Commander ticks each one before reporting it done. | 2 Dec 2026 | Commander | L34 |
| P33 | The owner's time is scarce: one summary per run, and only the decisions that need the owner. | 2 Dec 2026 | Commander, Adjutant | Commander |
| P34 | Every owner preference is recorded here and in the owning agent's brief. | 3 Dec 2026 | Commander | Sentry |
