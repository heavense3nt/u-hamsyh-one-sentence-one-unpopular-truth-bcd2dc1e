// One Sentence, One Unpopular Truth — entry #399
// Writes one original sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const TRUTH =
  "Nobody is too busy — they're just not interested enough, and the calendar is the polite way of saying so.";

// The entry is a single sentence; guard the invariant before anything
// touches the disk so a bad edit fails loudly instead of shipping.
function checkSentence(text: string): void {
  if (text.length !== 105) {
    throw new Error(`expected a 105-character sentence, got ${text.length}`);
  }
  const sentenceEnders = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnders !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
}

function resolveOutDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured !== "") {
    if (!isAbsolute(configured)) {
      throw new Error(
        `MAKEFUN_OUTPUT_DIR must be an absolute path, got: ${configured}`,
      );
    }
    return configured;
  }
  return "/output";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file is the sentence, byte for byte.
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

checkSentence(TRUTH);
writeEntry(resolveOutDir(), TRUTH);
