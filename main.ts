import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of the owner's work-from-home setup, written by the cat.
const entry =
  "One star: he promised we'd spend more time together. His laptop gets his lap. I get muted on Zoom.";

// Gate: entry.txt must be UTF-8 text of 1 to 130 characters, not only white space.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 130) {
  throw new Error(`entry must be 1-130 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`wrote entry.txt (${charCount} characters) to ${outputDir}`);
