// The Worst Line an AI Could Say — make.fun entry.
// Writes a single pickup line (<=140 chars) to /output/entry.txt.
// The line is the whole entry: flat, over-helpful, faintly ominous,
// and the joke lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You are not my type. You are my training data.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
