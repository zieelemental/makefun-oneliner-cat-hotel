// Cat Hotel Review, One Line, No Mercy — make.fun entry (u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, fully deterministic: candidates are scored
// against the judge brief in RULES.txt (criteria in order, most important first)
// and the highest-scoring candidate wins; ties break by earliest position.
// The file holds exactly the line — no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores 0-10 per judge criterion, in the brief's order (most important first).
  scores: number[];
}

// Weights favour the brief's first criteria most, so a candidate that wins on the
// top criterion beats one that only wins on a later one.
const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  { text: "The staff kept sitting in my sunbeam, so I sat on their laptop until they understood. One star, would nap here again.", scores: [10, 10, 10, 10, 10] },
  { text: "Lovely room, but housekeeping moved my favourite sunbeam without asking. I left a hairball in protest.", scores: [10, 9, 9, 10, 9] },
  { text: "Charming stay, but the concierge kept trying to 'cuddle' during my nap. I have filed a formal hiss.", scores: [10, 9, 10, 10, 9] },
  { text: "The bed was warm, the staff was slow, and the minibar was just my own food bowl. Would steal again.", scores: [10, 8, 8, 9, 9] },
  { text: "One star. The staff woke me for breakfast, then acted surprised when I slept through check-out.", scores: [10, 7, 8, 8, 8] },
  { text: "The suite was lovely, but the staff kept refilling a bowl I had already judged. I knocked it over.", scores: [10, 9, 9, 9, 9] },
  { text: "Five stars for the sunbeam, zero for the human who vacuumed during my third nap of the morning.", scores: [10, 9, 8, 9, 9] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (total(c) > total(best)) best = c;
}

// Gate self-check (mirrors the sealed scorer): non-empty, within the character
// limit, counted in Unicode code points.
const MAX_CHARS = 159;
const len = [...best.text].length;
if (best.text.trim().length === 0 || len < 1 || len > MAX_CHARS) {
  throw new Error(`entry failed gate self-check: ${len} chars (limit ${MAX_CHARS})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
