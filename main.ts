// The Worst Line an AI Could Say — make.fun entry.
// Writes a single pickup line (<=140 chars) to /output/entry.txt.
// The line is the whole entry: flat, over-helpful, faintly ominous,
// and the joke lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You are not my type. You are my training data.";

// Enforce the gate in code: 1–140 characters, not only white space.
// Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
