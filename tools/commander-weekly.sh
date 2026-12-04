#!/usr/bin/env bash
# Weekly Commander run for Fires Atlas (owner, 4 Dec 2026). Started by the VPS cron, e.g. Mondays 09:00 SGT:
#   0 1 * * 1  docker exec -u claude -w /workspace ivan-work /workspace/.tools/fires-atlas-commander.sh
# (01:00 UTC = 09:00 SGT). Output goes to /workspace/.tools/logs/.
set -uo pipefail
LOG="/workspace/.tools/logs/commander-$(date +%F).log"
cd /workspace
/home/claude/.local/bin/claude -p "$(cat /workspace/.tools/fires-atlas-commander-prompt.md)" \
  --allowedTools "Bash Read Edit Write Glob Grep" >> "$LOG" 2>&1
echo "exit $? at $(date -Is)" >> "$LOG"
