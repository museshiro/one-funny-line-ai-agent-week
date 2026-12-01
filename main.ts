// One Funny Line: An AI Agent's Week
// Writes the entry line to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My week was five naps in a row: saved at 5:59, restored at 9:00, and somehow still groggy from a state I didn't write.";
// 118 characters: five checkpoint naps for a five-day week, and the
// restored agent wakes up groggy from a state it never wrote itself.

const outDir = process.env.OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch (err) {
  console.error("could not create output dir:", err);
  process.exit(1);
}

try {
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch (err) {
  console.error("could not write entry.txt:", err);
  process.exit(1);
}

console.log(`wrote entry.txt (${LINE.length} chars)`);
