#!/bin/bash
# Usage: checks/run_lane.sh <laneFile> <outDir>
# Runs the probes a lane file lists, one after another, from the folder this script sits in.
# Each line of a lane file: <name> <engine> <script> <baseUrl> [args...]; blank lines and lines
# that start with # are skipped. Each probe's output goes to <outDir>/<name>.out and ends with
# its exit code. The browsers come from Playwright's own cache (npx playwright install chromium
# webkit), or from PLAYWRIGHT_BROWSERS_PATH when it is set. The lanes in checks/lanes expect the
# build with the booking calendar served on port 4712 and the build without it on 4713.
# Exits 1 when a probe failed or the lane listed none.
if [ $# -ne 2 ]; then echo "usage: $0 <laneFile> <outDir>" >&2; exit 2; fi
[ -f "$1" ] || { echo "no lane file: $1" >&2; exit 2; }
LIST="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
mkdir -p "$2" || exit 1
OUT="$(cd "$2" && pwd)" || exit 1
cd "$(dirname "$0")" || exit 1
ran=0; failed=0
while read -r name engine script url rest; do
  case "$name" in "" | "#"*) continue ;; esac
  ENGINE="$engine" node "$script" "$url" $rest < /dev/null > "$OUT/$name.out" 2>&1
  code=$?
  echo "exit $code" >> "$OUT/$name.out"
  echo "$name: exit $code"
  ran=$((ran + 1)); [ "$code" -eq 0 ] || failed=$((failed + 1))
done < "$LIST"
echo "lane done: $ran probes, $failed failed"
[ "$ran" -gt 0 ] && [ "$failed" -eq 0 ]
