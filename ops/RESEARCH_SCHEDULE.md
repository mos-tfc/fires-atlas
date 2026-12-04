# Research Schedule (owner order, 4 Dec 2026; Commander follows up)

All research runs on the **Antigravity CLI** in the main session (P29): `/workspace/.tools/agy-research.sh <prompt> <report>` (absolute paths).
Commander opens this file at the start of every run, starts what is due, and marks each line Done / Moved in the log at the bottom.
Nothing reaches the owner unless both gates are green (P51).

## The standard procedure (every research job)
1. **Prompt**: build it from the generators where one exists (`tools/gap_prompt.mjs`, `tools/new_country_prompt.mjs`, `tools/mass_prompt.mjs`); otherwise copy the rules block from an earlier prompt (official sources first, own language first, word-for-word key quote for every fact, one side's claims marked).
2. **Run** on Antigravity in the background; wait on the `.run` file, never on `pgrep` (it matches itself).
3. **Cross-check twice**: Antigravity verification prompt (link + quote for every source) **and** `tools/quote_check.py`. Keep a fact only if at least one check confirms it; drop NOT FOUND / DIFFERENT; replace dead links only with a working URL that opens (L42).
4. **Load** (Recce / Cartographer / Armourer), add glossary terms for new acronyms (P47), short types for new systems (P48), each army's own names (P49).
5. **Sentry** review; **gates**: `node tools/check.mjs` and `npm --prefix tools/regress test`.
6. **Preview** to the owner; **live** only on "push to live"; Herald adds the What's New lines (P44); update the Alignment tracker.
7. Save the report, the verification and the verdicts in `ops/research/updates/` and the prompt in `ops/research/prompts/`.

## Standing cadence
| When | Job | Owner | Notes |
|---|---|---|---|
| **Every Monday** | Commander sweep; start the week's research below; check the Alignment tracker | Commander | Sitrep line to the owner when something waits on them |
| **Every week** | Gap fill, up to 3 armies, thinnest first | Recce | Below 32 entries now: Australia 21, North Korea 24, Malaysia 25, Singapore 25, Indonesia 27, South Korea 29, India and Russia hold at 32+ |
| **Every week** | 10+ older acronyms into the glossary | Instructor | `ops/ACRONYM_BACKLOG.json`, most used first (P47) |
| **Every 2 weeks** | Videos by army: retry the NOT FOUND pairs and any new shared system | Armourer | Official channels first; clips go in pending for owner review (P50) |
| **Monthly, around the 28th** | Regional updates (4 regions, `tools/mass_prompt.mjs`) → Developments; LAST_UPDATED dates | Recce | Then Key Insights card for the month (rule 13) |
| **Monthly, around the 28th** | Ongoing conflicts: Russia–Ukraine and any conflict with fighting in the last 3 months (now Israel–Hezbollah) — timeline, forces, how fires were used, lessons, then revise Key Takeaways | Recce, Cartographer | Same source rules and labels as the case studies (P45) |
| **Quarterly** (Mar, Jun, Sep, Dec) | Level-up pass: every army to at least 32 entries; equipment names by army (P49) for new systems; settle open name questions | Recce, Armourer | |
| **Twice a year** (Jun, Dec) | Closed conflicts: check for new official lessons or inquiries; one new conflict proposed to the owner | Cartographer | New conflict only after owner approval of name and blurb |
| **Yearly** (Dec) | Full link check of every source; re-verify clips (oEmbed) | Archivist, Armourer | |

## Dated plan
| Week of | Research to start | Owner | Waits on owner? |
|---|---|---|---|
| **7 Dec 2026** | Build the **Finland** package from the verified report (70/73 quotes confirmed; fix Q230, drop Q726 and Q775); Cartographer: Europe, dot, outline | Recce, Cartographer | Preview, then "push to live" |
| 7 Dec | Gap fill: **Australia** (21) and **North Korea** (24) | Recce | Preview |
| **14 Dec** | **Japan official-source rewrite** (queued: 4th Artillery Regiment date, Type 96 / Type 99 official figures) | Recce | Preview |
| 14 Dec | Gap fill: **Malaysia** (25) and **Singapore** (25); videos-by-army retry, first round | Recce, Armourer | Clip review |
| **21 Dec** | Gap fill: **Indonesia** (27); settle Malaysia CM200 name | Recce, Armourer | Preview |
| **28 Dec** | **December regional updates** (4 regions) + **December Key Insights** + **ongoing conflicts refresh** (Russia–Ukraine, Israel–Hezbollah) + takeaways revised | Recce, Cartographer, Commander | Preview |
| **4 Jan 2027** | Quarterly level-up check; yearly link and clip check | Recce, Archivist, Armourer | Preview |
| **11 Jan 2027** | Ask the owner: **Loitering Munitions lessons** approach (deferred 3 Dec; do not retry the stopped content as it was) and next new army or conflict | Commander | **Yes, a decision** |
| **25 Jan 2027** | January regional updates + Key Insights + ongoing conflicts refresh | Recce, Cartographer | Preview |
| **14 Feb 2027** | Remind the owner the GitHub push token expires about 21 Feb 2027 | Commander | **Yes** |

## Log (Commander: one line per item, newest first)
- 2026-12-04 · Schedule written on the owner's order · Done
