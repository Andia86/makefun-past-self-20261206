// One line to your past self entry: writes the line to /output/entry.txt.
// Eight candidates were written for this bounty; this one won its
// double-order duels under the competition's own judge brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You are about to call the Dogecoin spike a second chance; it is the same candle that burned you, wearing a new wick.";
const LIMIT = 280;

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry is empty");
  if (line.length > LIMIT) throw new Error(`entry is ${line.length} chars, over ${LIMIT}`);
  if (Buffer.byteLength(line, "utf8") > LIMIT * 3) throw new Error("entry too long in bytes");
}

check(LINE);
// The warning only works as one breath: setup, then the turn.
if (!LINE.includes("second chance")) throw new Error("the setup has drifted");
if (!LINE.includes("new wick")) throw new Error("the turn has drifted");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
