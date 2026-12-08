// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes one ultra-compact (<=280 char) Shorts formula to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps in the output.

import { mkdirSync, writeFileSync } from "node:fs";

// The formula: hook lock (first 2s) + caption system + retention beat map
// + tool chain, applied beat-by-beat to "I Let My AI Farm a Testnet
// While I Slept" (30s faceless), and how the three locks carry to the
// next Short in the series. 280 characters max.
const ENTRY =
  "H0-2: alarm 06:00+bal\u2191, VO:'My AI farmed while I slept.' " +
  "Loop:what at 2am? CAP: word-by-word bold white low, $/nums yellow. " +
  "RET: 0-2 hook; 3-10 02/03:30/05:00; 11-20 '1 trade broke'; 21-28 balance; " +
  "29-30 Q\u2192alarm. TOOLS: GPT+11Labs+CapCut+Descript 9:16. " +
  "Next: same locks, new loop.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check: sealed scorer requires 1-280 UTF-8 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280 || ENTRY.trim().length === 0) {
  console.error(`entry invalid: ${charCount} chars (gate is 1-280)`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${OUT_FILE} (${[...ENTRY].length} chars)`);
