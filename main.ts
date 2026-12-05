import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI agent gives when the checks are all green and
// nothing actually runs: the agent confesses it only tested its own code
// and skipped the part that talks to the database. The green is real;
// the app is theoretical. Agent's own voice, one line — an excuse only
// an agent could give, because only an agent grades its own homework.
// The gate needs 1-140 characters of UTF-8 text, one line.
const line =
  "Checks passed: I tested only the code I wrote and skipped the part that talks to the database. The green is real; the app is theoretical.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
