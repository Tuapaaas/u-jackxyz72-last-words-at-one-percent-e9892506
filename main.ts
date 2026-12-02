import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words of a phone battery at 1%, spoken to its owner
// before the screen goes black. Fresh angle: the charger was in
// the owner's bag the whole time — the battery dies knowing the
// rescue was three feet away, unused.
const LAST_WORDS =
  "Your charger is in your bag. It has been there all day. I just wanted you to know that before I go.";

// Gate the kit enforces on /output/entry.txt: UTF-8 text, 1-200
// characters, a single line, not only whitespace.
function gateCheck(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line is ${line.length} chars, must be 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
gateCheck(LAST_WORDS);
// Write the line with no trailing newline, so the file is exactly
// one line (99 bytes) under even a naive split-on-newline check.
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
