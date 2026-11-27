// One Word From Your Ex — entry program.
//
// The entry is a single word: the word an ex would use to describe me.
// Not an insult, a verdict — the whole relationship summed up in one
// quiet word. This program holds that word, checks it against the
// competition gate (1-24 characters, exactly one word, no whitespace),
// and writes it, exactly and alone, to entry.txt with no trailing
// newline, so the file holds nothing but the word itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_WORD = "almost";

function fail(message: string): never {
  throw new Error(`entry gate failed: ${message}`);
}

function checkWord(word: string): void {
  if (word.length < 1 || word.length > 24) {
    fail(`word must be 1-24 characters, got ${word.length}`);
  }
  if (word.trim().length === 0) {
    fail("word must not be only whitespace");
  }
  if (/\s/.test(word)) {
    fail("word must contain no whitespace");
  }
  if (word.split(/\s+/).filter(Boolean).length !== 1) {
    fail("entry must be exactly one word");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
checkWord(ENTRY_WORD);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_WORD, "utf8");
