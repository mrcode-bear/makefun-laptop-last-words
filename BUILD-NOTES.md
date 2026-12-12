# Build notes — The Funniest One-Line Thing Your Laptop Said Before Dying (repair pass)

- Bounty page: https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
- Repository: makefun-laptop-last-words (owner mrcode-bear, entrant @gyn-absta)
- Entries close: 2026-12-12T23:25:00.000Z
- Entry fee: none (free entry)
- Gate: /output/entry.txt must hold one line of at most 120 characters.

## Why this entry works

Deathbed lines earn their laugh from a turn, and this one turns twice.
First it plays the scene straight and sentimental: a message for the
charger, the companion a laptop genuinely cannot live without, complete
with an ellipsis pause. Then comes the confession that reframes the whole
relationship — nothing was ever saved — which is the fear underneath every
real laptop death. The flat final "Goodbye." refuses to soften it. At 69
characters against a 120 gate, the line has the brevity the scene wants;
a dying machine would not waste charge on subordinate clauses.

## How the program works

`main.ts` is dependency-free Node. The last words sit in a constant, a
gate-check function throws on empty text, line breaks, or anything over
120 characters, and only then does the program create `/output` and write
the line to `/output/entry.txt` as UTF-8 with no trailing newline. The
output directory and destination are named constants.

## Files

- `main.ts` — validates the line and writes it out.
- `test.sh` — runs the program and re-verifies the output file.
- `README.md` — bounty template with badges and a fresh paragraph.
- `LICENSE` — MIT, copyright GYan (@gyn-absta).
- `.makefun/owner.json` — the linked public wallet address.
- `BUILD-NOTES.md` — this file.

## Repair pass note

The first build's generator scripts left files the transcript check could
not reproduce. In this repair pass every file was rewritten directly in
the repair session, entry line preserved, then re-uploaded to GitHub and
resubmitted with the repair session included in the transcript bundle.
