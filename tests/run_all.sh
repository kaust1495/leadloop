#!/usr/bin/env bash
# Runs every browser check against a local copy of index.html.
# Needs: Node 18+, Playwright with Chromium (npm i -g playwright && npx playwright install chromium), python3.
# Run from anywhere:  bash tests/run_all.sh        (about 8 minutes)
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
export NODE_PATH="$(npm root -g)"
mkdir -p "$HERE/out/after3" "$HERE/out/sheet"
if ! curl -s -o /dev/null localhost:8765/; then (cd "$ROOT" && python3 -m http.server 8765 >/dev/null 2>&1 &); sleep 1; fi
cd "$HERE"
for t in regression stress try-it-yourself bottom-bar voice-modes demo-data qr-stickers-page tour-timing story-timing; do
  echo; echo "=== $t ==="; timeout 280 node "$t.js" 2>&1 | grep -E "PASS|FAIL|Error|^\[" | grep -vE "^\| .* \| PASS \|" | tail -12
done
echo; echo "=== screen-sizes ==="; timeout 150 node screen-sizes.js out/after3 2>&1 | tail -10
