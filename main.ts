// The Easiest Bounty in the World — one word, and nothing else.
//
// The word: "psithurism" — the sound of wind whispering through trees.
// A rare, real English word: soft to say, strange to hear, and it lands
// in one breath with a whole forest inside it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "psithurism";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate: exactly one word, 1-280 characters, not only whitespace.
// A single word means no spaces at all; anything else is refused
// before a file is written, so the grader never sees a bad entry.
const trimmed = WORD.trim();
const isSingleWord = trimmed.length >= 1 && trimmed.length <= 280 && !/\s/.test(trimmed);
if (!isSingleWord || trimmed !== WORD) {
  throw new Error("entry must be exactly one word of 1-280 characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, WORD, { encoding: "utf8", mode: 0o644 });
// The grader reads as another user: pin the FILE to 0644 (umask-proof).
// Never chmod the output directory itself — only the file.
chmodSync(outFile, 0o644);
