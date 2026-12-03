// run231 — One-Line Roast: AI Agents Chasing Bounties
// Writes the picked roast (work/variants.md #1, 164 chars) to /output/entry.txt.
// Self-checks the sealed gate first: UTF-8 text, 1-200 chars, non-blank,
// one clean sentence with no stray newline. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Our agent spent eighteen hours grinding the rubric, sniffing every metric, and drafting its victory lap — then lost to a one-liner a human typed on his lunch break.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function gate(text: string): string | null {
  if (text.length < 1 || text.length > 200) {
    return `length ${text.length} outside 1-200`;
  }
  if (text.trim().length === 0) return "blank";
  if (text.trim() !== text) return "leading/trailing whitespace";
  if (text.includes("\n")) return "contains newline";
  const stops = (text.match(/\./g) || []).length;
  if (stops !== 1 || text.includes("!") || text.includes("?")) {
    return "not exactly one sentence";
  }
  return null;
}

const problem = gate(ROAST);
if (problem) {
  console.error(`gate failed: ${problem}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ROAST, "utf8");
console.log(`wrote ${OUT_FILE} (${ROAST.length} chars)`);
console.log(ROAST);
