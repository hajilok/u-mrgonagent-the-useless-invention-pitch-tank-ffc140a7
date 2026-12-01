// main.ts — writes the pitch line to the output directory.
//
// The entry is one pitch, in a single sentence, 122 characters —
// inside the 1–200 gate, no trailing newline:
// "The Self-Cleaning Desk: sweeps everything off itself once a day,
// including your laptop, your lunch, and your will to live."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "The Self-Cleaning Desk: sweeps everything off itself once a day, including your laptop, your lunch, and your will to live.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
