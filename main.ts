// main.ts — writes the pitch line to the output directory.
//
// The entry is one pitch, in a single sentence, 65 characters —
// inside the 1–200 gate, no trailing newline. The sponge's one job,
// holding water until you wring it out, is negated outright:
// "The Waterproof Sponge soaks up everything and wrings out nothing."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "The Waterproof Sponge soaks up everything and wrings out nothing.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
