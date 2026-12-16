import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning 3 A.M. cat text, picked from ten candidates scored against
// the judge brief (funny payoff, human feel, originality, specificity)
// and a position-swapped pairwise duel among the top four.
const ENTRY =
  "do not panic: I ate the corner of your boarding pass at 3:04, so legally you live here with me now. forever-ish.";

const MAX_ENTRY_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 120
// characters on exactly one line, not only white space. Fail loudly
// here rather than write an entry the gate would refuse.
function assertGate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`,
    );
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

// Second guard, stricter than the gate: no carriage returns, tabs or
// other control characters, no leading/trailing white space the judge
// would see as padding, and the character count measured in Unicode
// code points so a future edit cannot sneak past the limit in bytes.
function assertTextShape(entry: string): void {
  if (/[\u0000-\u001f\u007f]/.test(entry)) {
    throw new Error("entry must not contain control characters");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  const codePoints = [...entry].length;
  if (codePoints < 1 || codePoints > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_ENTRY_CHARS} code points, got ${codePoints}`,
    );
  }
}

function main(): void {
  assertGate(ENTRY);
  assertTextShape(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
  console.log(ENTRY);
}

main();
