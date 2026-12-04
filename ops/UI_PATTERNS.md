# UI Patterns (owned by Designer; Commander ensures)

One way to show each kind of thing, everywhere in the app (owner, 3 Dec 2026, P46). A new screen uses these; a screen that differs is a defect.

| Thing | The one pattern | Component |
|---|---|---|
| Sources on a card (entry, news item, Artillery in Context card) | Foot of the card under a rule: **Sources (N) · as of YYYY-MM ⌄**, folded; each source = italic underlined title (publisher, year) | `SourcesFold` |
| Sources for numbered text (conflict case study) | `[n]` after the line; tapping it opens **Sources (N) ⌄** and scrolls to item n; one-side sources carry a label (P45) | `CaseStudy` |
| Related entries | **Related (N) ⌄**, folded; grouped under each army's flag and name; general lessons under "General lessons" | `RelatedLinks` |
| Case-study takeaways | Last part 'Key Takeaways (Analysis)': bold head, one or two sentences, [n] sources of the lines it rests on; a line says how it differs from Lessons Published | `CaseStudy` |
| Sections a learner opens | Bordered card, title left, count and chevron right, closed by default (What's New releases and topics, case-study parts) | — |
| Timelines | Vertical line with dots; dates only until tapped; tapped date turns amber and opens its text, one line per item (Artillery in Context, conflict Timeline, What's New) | `ContextTimeline`, `TimelineBody`, `NewsView` |
| What / How / Why blocks | Coloured left rule and label; How and Why fold to "N points · tap to read" | `Block` |
| Acronyms and terms in any learner text | Dotted underline; tap opens the definition under the line; first mention per card or part only; equipment names open the equipment card. Any new text block uses it; a missing acronym goes into the glossary | `TermText` inside `TermScope` |
| Equipment names in text | First mention: name links to the card, then a muted short type in brackets, e.g. M109A7 (155mm Self-Propelled Howitzer); not in titles; skipped when the text already says it | `TermText` + `EQUIPMENT_SPECS[n].s` |
| Sides of a conflict | Chips, one per side, wrapping; one side or none = plain list with the side named | `ForcesTabs` |
| Steps in order (how fires were used) | Numbered step buttons, current one amber with its text open; 'Play the Flow' steps through every 3.5 s; tap any step | `FiresFlow` (like Artillery in Context's Play the Flow) |
| Lists of equipment | Alphabetical by the name the reader sees (the army's own name under that army), numbers in natural order; Ranges keeps the main weapon ticked first | `byKitName` |
| Labels and buttons | Title case (P42); chips wrap, no sideways scroll | `Chip`, `Btn` |

## Checks before any learner-facing change goes to preview (both gates: tools/check.mjs and tools/regress, P51)
1. Every screen touched uses the patterns above (search the diff for hand-built source lists, `Sources` headings, open-by-default lists).
2. Render it (jsdom test) and scan the page text for stray code: `{`, `}`, `)}` (L44).
3. Same wording for the same thing: "Sources", "Related", "Tap a date…".
