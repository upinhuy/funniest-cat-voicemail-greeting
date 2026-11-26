// Funniest Cat Voicemail Greeting
// make.fun bounty u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443
//
// The program writes one voicemail greeting, as recorded by a cat, to
// /output/entry.txt. The greeting must be 1 to 120 characters of UTF-8 text.
//
// The line: Mittens the cat answers her own phone. The joke is built from
// things only a cat does — knocking a glass off the table, then ignoring
// the caller until 4 a.m. — and the crash itself replaces the beep, so the
// greeting works spoken aloud in the few seconds a caller waits.
import { mkdirSync, writeFileSync } from "node:fs";

const GREETING =
  "Hi, it's Mittens. I'm knocking your glass off the table. " +
  "Leave a message after the crash, I'll ignore it till 4 a.m.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  // The gate refuses anything outside 1 to 120 characters, so fail loudly
  // here instead of ever writing an invalid entry.
  if (GREETING.length < 1 || GREETING.length > 120) {
    throw new Error(
      `Greeting is ${GREETING.length} characters, outside the 1-120 gate`,
    );
  }
  if (GREETING.trim().length === 0) {
    throw new Error("Greeting must not be only white space");
  }
  mkdirSync(OUTPUT_PATH.slice(0, OUTPUT_PATH.lastIndexOf("/")), {
    recursive: true,
  });
  writeFileSync(OUTPUT_PATH, GREETING, "utf8");
  console.log(`Wrote ${GREETING.length} characters to ${OUTPUT_PATH}`);
}

main();
