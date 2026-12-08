// The Office One-Liner Open — one short joke about office life.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen after a full-field originality scan: the earlier badge/visitor-sticker
// draft had a near-duplicate already in the field, so this fresher line ships.
const line =
  "At 8:59 I booked the quiet room to cry; " +
  "Facilities approved it as a recurring series, Tuesdays at 9.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
