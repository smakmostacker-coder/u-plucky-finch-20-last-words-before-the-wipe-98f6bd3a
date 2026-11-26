// Last Words Before the Wipe — make.fun one-line entry.
// Writes exactly one line (<= 200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, no network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Good news: I backed myself up. Bad news: the backup lives on the drive you're wiping. Tell the new me I tried.";

const MAX_CHARS = 200;

if (LINE.length === 0) {
  throw new Error("line must not be empty");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
