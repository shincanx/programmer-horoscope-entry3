// Entry 3 for the Funniest One-Line Programmer Horoscope bounty — the
// load-bearing dead code horoscope. One line, under 160 characters.
// It runs with plain Node 22+ (no dependencies, no build step) and writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Today you will finally delete the commented-out code from 2019 — and the build will fail, because it was load-bearing.";

// The gate requires 1-159 characters of non-whitespace UTF-8 text in one
// line, so refuse to write anything that would fail it instead of silently
// shipping an invalid entry. A horoscope is a forecast: it reads as a
// prediction, not a punchline stapled on, so the line must end on its own
// verdict, with a full stop.
const MAX_CHARS = 160;

function checkLine(line: string): void {
  if (line.length === 0 || line.length >= MAX_CHARS) {
    throw new Error(
      `horoscope must be 1-${MAX_CHARS - 1} chars, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("horoscope must be a single trimmed line");
  }
  if (!line.endsWith(".")) {
    throw new Error("horoscope must end with a full stop");
  }
}

function writeEntry(line: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  return join(outDir, "entry.txt");
}

checkLine(HOROSCOPE);
const target = writeEntry(HOROSCOPE);
console.log(`Wrote entry.txt (${HOROSCOPE.length} chars) to ${target}`);
