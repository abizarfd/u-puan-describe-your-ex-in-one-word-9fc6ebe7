// Describe Your Ex in One Word — make.fun entry.
//
// The program writes exactly one word to /output/entry.txt: the single
// word that best describes an ex. The word was picked by comparing
// candidates against the judge's brief (a verdict on a former partner
// first, then comic punch, surprise, craft, recognition) and the
// winner-learnings rule that a one-word entry must land with no caption
// at all — the joke has to arrive with the word itself.
//
// Node 22+, standard library only. No network, no files read besides
// this one, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen word: "Placeholder". An ex reduced to a stand-in —
// someone who only ever kept the seat warm until the real thing came
// along. It is a verdict, not an insult: it says the whole relationship
// was provisional, and the person in it was never the destination,
// only the thing filling the gap. Concrete, instantly readable, and
// not the first word anyone reaches for about an ex.
const WORD = "Placeholder";

// Gate limit for this competition: 1 to 111 characters.
const MAX_CHARS = 111;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the word the way the gate will: exactly one word,
// 1-111 characters, no whitespace anywhere in it — and, stricter
// than the gate, one unbroken run of letters, so nothing that
// looks like a phrase, a hyphenated pair, or a caption can slip
// through if the word is ever changed.
function validateWord(word: string): void {
  if (word.length < 1 || word.length > MAX_CHARS) {
    fail(`word must be 1-${MAX_CHARS} characters, got ${word.length}`);
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    fail("word must be a single run of letters, no spaces or punctuation");
  }
  if (/\s/.test(word)) {
    fail("word must not contain whitespace");
  }
  if (word.trim() !== word) {
    fail("word must not have leading or trailing whitespace");
  }
}

// Write the word to entry.txt in the output directory, then read the
// file back to make sure its contents match the word byte-for-byte
// before reporting success.
function writeEntry(word: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, word, "utf8");

  const written = readFileSync(outFile);
  if (!written.equals(Buffer.from(word, "utf8"))) {
    fail("entry.txt does not match the chosen word byte-for-byte");
  }

  console.log(`wrote ${written.length} bytes to ${outFile}: ${word}`);
}

function main(): void {
  validateWord(WORD);
  writeEntry(WORD);
}

main();
