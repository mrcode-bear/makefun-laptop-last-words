// makefun-laptop-last-words — repair pass, written directly in this session.
//
// A dying laptop gets one line of last words, capped by the gate at 120
// characters. This program validates that line and writes it to
// /output/entry.txt in UTF-8, exactly as written, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// The gate allows at most 120 characters here — the tightest budget of
// this batch, which suits a deathbed line.
const CHAR_LIMIT = 120;

// Where the entry file must be written for the runner.
const OUTPUT_DIR = "/output";
const ENTRY_DEST = `${OUTPUT_DIR}/entry.txt`;

// Romance first ("Tell the charger… I loved you"), then the confession
// every laptop owner dreads hearing at the end: nothing was ever saved.
const LAST_WORDS =
  "Tell the charger… I loved you. Also, I never saved anything. Goodbye.";

/**
 * Check the line against the gate before writing: non-empty, single
 * line, within the character limit. Throws on any violation.
 */
function gateCheck(text: string): void {
  if (text.length === 0) throw new Error("last words are empty");
  if (/[\r\n]/.test(text)) throw new Error("last words must be one line");
  if (text.length > CHAR_LIMIT) {
    throw new Error(`line is ${text.length} chars; limit is ${CHAR_LIMIT}`);
  }
}

gateCheck(LAST_WORDS);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_DEST, LAST_WORDS, "utf8");
