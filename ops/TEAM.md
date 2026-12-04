# Fires Atlas Team

One manager, workers under it, and one owner for every part of the app. Commander reads this file at the start of every run.

## Chain

```
Owner (decides: clips, new armies, Key Insights, merges of new features, rules)
└── Commander: plans, tasks, checks, publishes, reports to the owner
    ├── Adjutant: weekly audit of the team, reports to Commander
    ├── Sentry: quality gate; every change passes Sentry before it goes live
    ├── Signaller: research queue and Research Desk
    ├── Recce: content lead; tasks the country researchers (via Commander)
    │   └── recce-<country> ×13 (research only, never edit the app)
    ├── Archivist: public links for named-only sources
    ├── Armourer: equipment, specs, videos, ranges
    ├── Liaison: links between armies, exercises, Map
    ├── Instructor: lessons, exercises, glossary, Artillery in Context
    ├── Observer: the learner's view and learner feedback
    ├── Engineer: code, build, deploy, Worker, speed, accessibility
    ├── Designer: one look across the app (UI_PATTERNS)
    └── Herald: front page, What's New, README
```

**Workers launch only from the main session.** Subagents cannot launch subagents, so Commander runs as the main session. Run it with `claude --agent commander`, or tell the session "act as Commander". Commander launches every worker, including Recce's country researchers.

**Cloud routines check only (owner decision, 2 Dec 2026).** The Weekly Checks (Mon 06:00 SGT) and Instructor Checks (alternate Wed 06:00 SGT) run in the cloud, where most websites are blocked. They never edit the app and never hand prompts to the owner. Each writes one report of findings and tasks to `ops/inbox/<date>-<routine>.md` on the branch `agent/checks`. Commander reads that inbox at the start of every run and decides what to act on. Research that needs the web runs in the main session on the VPS, through the Antigravity CLI (`/workspace/.tools/agy-research.sh`).

## Coverage map

| App area | Data or code | Owner | Cadence | Health signal (Amber or Red when…) |
|---|---|---|---|---|
| Library entries, per army | `app_data.js` | Recce + recce-&lt;country&gt; | Monthly update (end of month), gap fills between | army's date in `LAST_UPDATED.json` older than 35 days; army under 20 entries; topic area empty |
| Sources and links | `sources` in entries | Sentry (all new), Archivist (old US) | Every PR; weekly | dead or wrong link; named source with no link |
| Developments: News | `developments.js` items | Recce | End of month | `updated` older than 35 days |
| Developments: Key Insights | `developments.js` insights | Recce, owner approves | End of month (rule 13) | no card for last month |
| Learn: lessons and exercises | `lessons.js`, `levels.js` | Instructor | Fortnightly, and after each load | new entries not in any lesson; recall-only lessons |
| Glossary and tappable acronyms (P47) | `glossary.js`, `ops/ACRONYM_BACKLOG.json` | Instructor (Designer checks, Commander ensures) | With each load; backlog weekly | check.mjs acronym failure; backlog not shrinking |
| Artillery in Context | `context.js` | Instructor (content), Herald (wording) | Quarterly | dead video or source; empty Did You Know slot |
| Equipment cards and specs | `equipment_links.js`, `equipment_specs.js` | Armourer | Weekly | system with no specs; unlinked system (check.mjs warning) |
| Videos | `video_links.js`, `video_meta.js` | Armourer, owner approves | Weekly | system with no clip; clip fails oEmbed; clips waiting at `?review` |
| Ranges | `range_data.js` | Armourer | With each load | army with range figures in its entries but no rows |
| Kill Chain | `kill_chains.js` | Recce | With each new army | army with no chain |
| World map: globe, regions, army dots and names, Conflicts | `world.js`, `public/world-110m.json` | Cartographer | With each new army or conflict entry; monthly | check.mjs Globe/World failure; army not on the globe; names overlapping; conflict id missing |
| Map and exercises | `exercises.js` | Liaison | Monthly | army with no exercise links; partial participant list |
| Compare | `MAIN_ARMY`, `FORCE_ALIASES` in `FiresAtlas.jsx` | Engineer | With each new army | army missing from Compare |
| Regressions (P51): content check and screen-by-screen suite | `tools/check.mjs`, `tools/regress/run.mjs` | Engineer (Designer adds checks for new patterns; Commander ensures) | Every change, before preview and live; weekly on main | either gate red; a lesson without a check |
| Look and behaviour: one pattern per kind of thing (sources, related, folded sections, timelines) | `ops/UI_PATTERNS.md`, shared components in `FiresAtlas.jsx` | Designer (Commander ensures, P46) | Every learner-facing change; weekly | a screen that differs from UI_PATTERNS; stray code text on a screen |
| Front page, What's New, README | `WelcomeView`, `changelog.js`, `README.md` | Herald (Commander tracks What's New, P44) | After any learner-facing change; dated What's New row with every live push | counts or features out of date; check.mjs What's New failure or warning (live day with no dated row) |
| Research queue and Desk | `ops/RESEARCH_QUEUE.md`, `ops/research/DESK.json` | Signaller | Weekly | returned prompt still open; Desk out of date |
| Learner feedback | KV `FEEDBACK` via `/admin/feedback` | Observer | Weekly | unread items |
| Site, build, Worker, speed | `src/FiresAtlas.jsx`, `public/`, `worker/`, `wrangler.jsonc` | Engineer | Weekly, and after code changes | failed build; stale bundle; console error; bundle +10% |
| Rules and lessons | `ops/AGENT_RULES.md`, `ops/LESSONS.md` | Sentry (lessons), owner (rules) | When a new mistake appears | mistake repeated |
| Team follow-up | `ops/TASKS.md` | Adjutant → Commander | Weekly | overdue run; item with no owner |

## Rhythm

| When | Who | What |
|---|---|---|
| Weekly (Mon) | Commander | Sitrep: coverage sweep, tasking, report to the owner |
| Weekly | Adjutant, Sentry, Armourer, Observer, Engineer | Audit; checks on `main`; links and clips; feedback and live review; site health |
| Fortnightly | Instructor | Lessons and exercises |
| Monthly (around the 28th) | Recce + researchers, Liaison | Regional updates through the CLI, Key Insights draft, exercises |
| Quarterly | Instructor, Herald | Artillery in Context, front page |
| On each new army | Recce → Sentry → Armourer, Instructor, Liaison, Engineer → Herald | Load, check, wire in, announce |

## New army: order of work
1. Recce generates the new-army prompt (`node tools/new_country_prompt.mjs "<Country>"`). Commander runs it through the CLI, or Signaller hands it to the owner.
2. Sentry checks the report's sources (`tools/quote_check.py`, then reads non-MATCH lines by hand).
3. Recce loads the entries, news, kill chain and LAST_UPDATED date.
4. Then, in parallel:
   - Armourer: specs, clips (`ok: false`) and range rows.
   - Instructor: lessons, exercises and glossary.
   - Liaison: exercises and links to other armies.
   - Engineer: COUNTRY_COLOUR, MAIN_ARMY, the flag in `src/content/flags.js` and the views.
   - Cartographer: the army on the World globe (region, dot, name side, outline) and any conflict entries (`src/content/world.js`).
5. Sentry checks the whole change, then Herald updates the front page and What's New.
6. Commander adds a `recce-<country>` researcher by copying an existing one and changing its scope, sources and search language.

Research cadence and dated plan: `ops/RESEARCH_SCHEDULE.md` (Commander follows it every run).
