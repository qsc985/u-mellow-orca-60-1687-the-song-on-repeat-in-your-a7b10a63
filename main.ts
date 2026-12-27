// The Song on Repeat in Your Headphones the Longest
// program/v1 entry: writes one line to entry.txt.
// Pure Node stdlib, deterministic, no network.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: "three winters" answers "longest" outright, the dying
// earbud puts it in headphones, and rewinding before the stop is the
// repeat-listener habit only someone who never lets it finish has.
const line =
  "'Holocene' by Bon Iver, three winters on the night bus with one earbud dying, rewinding for the crack in 'I was not magnificent' before my stop.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("line is empty");
  if (/[\r\n]/.test(text)) throw new Error("line must be a single line");
  if (/ {2,}/.test(text)) throw new Error("line has double spaces");
  if (text !== text.trim()) throw new Error("line has leading/trailing space");
  const total = text.length + 1; // plus trailing newline
  if (total > 200) throw new Error(`line too long: ${total} > 200`);
}

validate(line);

const payload = line + "\n";

// In the grader sandbox /output exists; locally mirror cwd-relative only.
const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), payload, "utf8");

console.log(line);
console.log(`chars: ${line.length} (+newline = ${payload.length})`);
