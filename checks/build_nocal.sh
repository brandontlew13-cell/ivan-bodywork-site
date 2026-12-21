#!/bin/bash
# Usage: checks/build_nocal.sh <siteCheckout> <workDir>
# Builds the site in <siteCheckout> with the booking link switched off into <workDir>/out-nocal,
# then restores content/site.ts and rebuilds the normal site into <siteCheckout>/out.
# content/site.ts is changed in place behind a backup and a restore trap (LESSONS.md, 2026-12-06).
# The backup and both build logs go in <workDir>. Exits 1 when a step fails.
set -u
if [ $# -ne 2 ]; then echo "usage: $0 <siteCheckout> <workDir>" >&2; exit 2; fi
R="$(cd "$1" && pwd)" || exit 1
mkdir -p "$2" || exit 1
S="$(cd "$2" && pwd)" || exit 1
cd "$R" || exit 1
fail=0
cp content/site.ts "$S/site.ts.keep" || exit 1
trap 'cp "$S/site.ts.keep" "$R/content/site.ts"' EXIT
python3 - <<'PY' || { echo "the booking link line is not in content/site.ts exactly once"; exit 1; }
from pathlib import Path
p = Path("content/site.ts")
s = p.read_text()
old = 'bookingEmbedUrl: "https://cal.com/ivanbodywork/session" as string | null,'
assert s.count(old) == 1
p.write_text(s.replace(old, 'bookingEmbedUrl: null as string | null,'))
PY
npx tsc --noEmit; c=$?; echo "nocal tsc exit: $c"; [ "$c" -eq 0 ] || fail=1
npm run build > "$S/build-nocal.log" 2>&1; c=$?; echo "nocal build exit: $c"
if [ "$c" -eq 0 ]; then
  rm -rf "$S/out-nocal" && cp -R out "$S/out-nocal" && echo "copied no-calendar build" || fail=1
else
  fail=1
fi
cp "$S/site.ts.keep" content/site.ts
trap - EXIT
cmp content/site.ts "$S/site.ts.keep" && echo "site.ts restored, identical" || fail=1
npm run build > "$S/build-cal.log" 2>&1; c=$?; echo "calendar build exit: $c"; [ "$c" -eq 0 ] || fail=1
cal=$(grep -c "cal.com/ivanbodywork" out/book/index.html)
nocal=$(grep -c "cal.com/ivanbodywork" "$S/out-nocal/book/index.html")
echo "booking link on /book/: calendar build $cal, no-calendar build $nocal"
{ [ "$cal" -gt 0 ] && [ "$nocal" -eq 0 ]; } || fail=1
exit $fail
