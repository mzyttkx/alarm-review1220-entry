import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: keep the five-star framing, but sharpen the debt image
// (rent, not generic money) and land the snooze joke on the nine-minute
// installment plan that quietly cost the reviewer his job.
const MAX_CHARS = 140;

const parts: readonly string[] = [
  "Five stars: it screams at 6:30 like I owe it rent,",
  "and snooze has negotiated me from employee to unemployed,",
  "nine minutes at a time.",
];

function assemble(segments: readonly string[]): string {
  const text = segments.join(" ").replace(/\s+/g, " ").trim();
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length > MAX_CHARS) {
    throw new Error(`line too long: ${text.length} > ${MAX_CHARS}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(assemble(parts));
