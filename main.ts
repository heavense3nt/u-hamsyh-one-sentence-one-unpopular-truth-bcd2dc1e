// One Sentence, One Unpopular Truth — entry #399
// Writes one original sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody is too busy — they're just not interested enough, and the calendar is the polite way of saying so.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
