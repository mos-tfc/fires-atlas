# Inbox for Commander

The cloud check routines write their reports to this folder on the branch `agent/checks`, never on `main`. Each report is `<yyyy-mm-dd>-weekly.md` or `<yyyy-mm-dd>-instructor.md`.

Every report has the same format:
1. A Red, Amber or Green status for each area in `ops/TEAM.md`, with evidence.
2. A task list for Commander. Each task gives the owning agent, what to do, why, the evidence, and a priority from P1 (broken) to P3 (improvement).
3. Questions for the owner.

Commander reads new reports at the start of each run and logs them under Commander in `ops/TASKS.md` as processed.
