// The 5 A.M. Alarm Clock Text-Off entry.
//
// Idea: skip the tired snooze-button material. The clock is cheerful and
// faintly smug because it is not acting alone -- yesterday-you ordered this
// wake-up and future-you will be grateful for it, so present-you, the only
// one objecting, loses the vote two to one. One text-message line, a fresh
// angle, and the punch lands on the first read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

const entry =
  "Good morning! Yesterday-you set me for 5 A.M. and future-you will thank me, so present-you is outvoted two to one.";

function validate(text: string): void {
  // Count Unicode code points, matching the gate's character limit.
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The line must name the moment it is sent, so it can only be read as
  // the alarm clock's 5 A.M. text and nothing else.
  if (!text.includes("5 A.M.")) {
    throw new Error("entry must mention 5 A.M.");
  }
  // Round-trip through UTF-8 to prove the text encodes cleanly.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8 text");
  }
}

validate(entry);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");

// Read back and confirm the bytes on disk are exactly the validated line.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== entry) {
  throw new Error("read-back mismatch: /output/entry.txt differs from entry");
}
validate(written);
console.log(`wrote ${[...written].length}/${MAX_CHARS} chars: ${written}`);
