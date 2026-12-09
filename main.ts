// main.ts — One Line, One Whole Story (make.fun)
// Writes one line (1 to 240 characters): a whole tiny story — a character,
// a turn, and an ending that lands.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), and exits 0 only if that write succeeds.
// Run: node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Old Lin spent forty years shouting at the sleeping town to wake up; the morning it finally woke, the town asked him to please keep it down.";

// Self-check: the sealed scorer only accepts one line of UTF-8 text of
// 1 to 240 characters, not only whitespace. Count code points, as the
// scorer does.
if ([...STORY].length < 1 || [...STORY].length > 240) {
  throw new Error(
    `Story must be 1-240 characters, got ${[...STORY].length}`,
  );
}
// Count words once and reuse the count: the count in the final log must
// agree with the count checked here.
const wordCount = STORY.trim().split(/\s+/).length;
if (STORY.trim().length === 0 || STORY.split("\n").length !== 1) {
  throw new Error("Story must be a single non-blank line");
}
if (STORY !== STORY.trim()) {
  throw new Error("Story must not start or end with whitespace");
}
// Reject control characters: a stray control byte would make the sealed
// scorer reject the entry as non-text, and it is invisible in a normal
// review.
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(STORY)) {
  throw new Error("Story must not contain control characters");
}

// Write the line with NO trailing newline: the sealed scorer counts the
// file's characters (1-240), and the committed entry.txt is exactly the
// 139-character line, so what is written here must match it byte for byte.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
  // Verify the write: read the file back and confirm it is byte-identical
  // to what we intended. A partial or garbled write must fail loudly
  // instead of submitting a corrupted entry to the sealed scorer.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== STORY) {
    throw new Error("Written entry.txt does not match the story");
  }
} catch (err) {
  console.error(
    `Could not write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
}
console.log(
  `Wrote ${[...STORY].length} characters (${wordCount} words) to ${join(outDir, "entry.txt")}`,
);
