#!/bin/sh
# Repair-pass gate test for makefun-laptop-last-words.
# Runs the program, then checks /output/entry.txt decodes as UTF-8, is a
# single line, and fits the tight 120-character gate with no trailing
# newline.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

words = Path("/output/entry.txt").read_bytes().decode("utf-8")
assert words, "entry file is empty"
assert len(words) <= 120, f"line is {len(words)} chars, over the 120 gate"
assert "\n" not in words and "\r" not in words, "must be one line only"
print(f"entry ({len(words)}/120 chars): {words}")
print("GATE PASS")
PY
