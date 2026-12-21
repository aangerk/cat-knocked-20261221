// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over —
// one line, cat's own voice, not sorry. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't knock over your full glass of red wine; I signed the rug with it — you left my pen 2cm from the table edge for 40 minutes.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: one line, at most 280 characters; trailing newline counts too.
  if (chars < 1 || chars + 1 > 280) throw new Error(`gate: ${chars} chars, need 1-279`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["full glass of red wine", "signed the rug", "2cm", "40 minutes"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
