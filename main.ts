/**
 * letter-friend-needs-after
 * ==========================
 * Entry for the make.fun competition
 * "Write the Letter a Friend Needs After Their First Crypto Mistake".
 *
 * The program writes one short, warm letter to a friend who has just made
 * their first crypto mistake, to /output/entry.txt. The competition gate
 * requires the file to be UTF-8 text of 1 to 700 characters, so the program
 * counts the letter in code points and refuses to write anything that
 * would break the cap.
 *
 * Standard library only. No network, no input files, no dependencies.
 * The output directory is /output by default (the grader mounts it); set
 * OUTPUT_DIR to point it somewhere else for a local test run.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate's hard cap: the entry must be between 1 and 700 characters.
const MAX_CHARS = 700;

// Where the grader expects the entry. Never delete this folder: the
// grader mounts it, so only create it (recursively) and overwrite the
// file inside it.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The letter itself, kept as one paragraph per array entry so each beat
// of it stays readable on its own. The paragraphs are joined with a
// blank line between them, which is how the letter is meant to read.
//
// What the letter is doing, beat by beat:
//   1. A plain greeting — this is a letter, not an explainer.
//   2. Naming how the mistake feels, from someone who has been there.
//   3. The one honest lesson worth keeping: only risk money you can
//      afford to lose.
//   4. The turn: the mistake is survivable, and an ending to hold on to.
const PARAGRAPHS: string[] = [
  "Hey,",

  "I heard what happened, and I know that sick feeling — I had it too, " +
    "the first time I lost money I could not spare. It stings because " +
    "you trusted your own judgment and it let you down. That does not " +
    "make you stupid. It makes you human.",

  "Here is the one thing I wish someone had told me back then: only " +
    "risk money you can afford to lose. The market does not care how " +
    "sure you feel, and the only way to think straight is knowing your " +
    "rent and dinner are safe whatever happens.",

  "You have not ruined anything. You just paid for a lesson most people " +
    "do not learn until it costs them far more. Breathe, step back, and " +
    "when you are ready, start small and slow. I will be right here.",

  "— Your friend",
];

/**
 * Join the letter's paragraphs into the finished text, with a blank
 * line between paragraphs and no trailing newline.
 */
function buildLetter(paragraphs: readonly string[]): string {
  return paragraphs.join("\n\n");
}

/**
 * Count characters the way the gate does: one count per Unicode code
 * point, so an em dash or any other multi-byte character still counts
 * as a single character.
 */
function countChars(text: string): number {
  return [...text].length;
}

/**
 * Check the letter against the gate before anything is written:
 * non-empty, not only whitespace, and within the 700 character cap.
 * Throws with a plain message when the letter would fail the gate.
 */
function validateLetter(text: string): void {
  const chars = countChars(text);
  if (text.trim().length === 0) {
    throw new Error("Letter is empty or only whitespace; the gate needs real text.");
  }
  if (chars > MAX_CHARS) {
    throw new Error(
      `Letter is ${chars} characters, over the ${MAX_CHARS} character cap.`,
    );
  }
}

/**
 * Write the letter to /output/entry.txt, creating the output folder
 * first if it is not there yet.
 */
function main(): void {
  const letter = buildLetter(PARAGRAPHS);
  validateLetter(letter);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, letter, "utf8");

  // Read the file back and confirm the grader will see exactly the
  // letter that passed validation — a write that silently lands
  // somewhere else is worse than a crash, because the crash at least
  // shows up in the grading log.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== letter) {
    throw new Error("entry.txt does not match the validated letter");
  }

  const bytes = Buffer.byteLength(letter, "utf8");
  console.log(
    `Wrote ${OUTPUT_FILE}: ${countChars(letter)} characters, ${bytes} bytes.`,
  );
}

main();
