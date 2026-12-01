import { mkdirSync, writeFileSync } from "node:fs";

// One sentence (max 180 chars) — an unpopular food opinion that could
// start an argument at any dinner table.
// Angle: salting food before tasting it — a habit everyone at the table
// has a stake in. Revised: "public vote of no confidence" lands harder
// than "announcing they don't trust", and the shorter opening gets to
// the punch faster.
const LINE =
  "Salting your food before you've tasted it is a public vote of no confidence in the cook, the recipe, and your own tongue.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry length ${LINE.length} outside gate 1-180`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
