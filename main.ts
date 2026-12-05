// Entry for make.fun's "The Pettiest Line a Program Ever Delivered" bounty.
// This program writes one original line — the pettiest thing a piece of
// software has ever done to a person — to /output/entry.txt.
// The line is deterministic: the same text is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `The spellchecker underlined my own name in red, then helpfully offered to fix it to "Nobody" — as if it knew something I didn't.`;

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 140
// characters, not only white space, and the entry must be a single line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `Entry must be 1 to 140 characters, got ${ENTRY.length}.`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars, single line).`);
