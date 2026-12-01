// One-Line Tech Roast — entry program for make.fun.
// Writes one roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No network, no input files, exits 0 on success.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Autocomplete finished my sentence, my thought, and — worst of all — my apology.";

// The gate needs 1 to 160 characters: fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} characters, gate needs 1-160`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
