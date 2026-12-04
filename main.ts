// The Easiest Bounty in the World — v2
// One word: "ultracrepidarian" — a person who gives opinions
// beyond their knowledge. A real, rare English word: strange,
// funny, and sharp enough to land in a single breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "ultracrepidarian";

// The entry must be exactly one word: no spaces, no punctuation,
// no trailing newline — the gate counts raw bytes.
if (!/^[^\s]+$/.test(WORD)) throw new Error("entry must be a single word");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
