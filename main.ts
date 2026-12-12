// The Funniest One-Line Thing Your Laptop Said Before Dying
// Entry for make.fun bounty u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.
// Writes exactly one text (at most 120 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tell the charger… I loved you. Also, I never saved anything. Goodbye.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
