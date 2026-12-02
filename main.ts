// Funniest One-Line Programmer Horoscope — entry program (harness program/v1).
// Writes the one-line horoscope to /output/entry.txt.
// Gate (per RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space. Anything else is invalid (Valid = 0).
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, a star-sign forecast that sounds like a real horoscope
// until the last few words land the joke.
const ENTRY =
  "Virgo: the stars say today you will finally delete that dead code, and tomorrow you will find out why it was load-bearing.";

const MAX_CHARS = 159;

// Gate check 1: length in Unicode code points, 1..159 characters.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry is ${charCount} characters, must be 1..${MAX_CHARS}`);
}

// Gate check 2: not only white space.
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// Gate check 3: valid UTF-8 (round-trip through TextEncoder/TextDecoder).
const bytes = new TextEncoder().encode(ENTRY);
if (new TextDecoder("utf-8", { fatal: true }).decode(bytes) !== ENTRY) {
  throw new Error("entry is not valid UTF-8");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${charCount} chars, ${bytes.length} bytes)`);
