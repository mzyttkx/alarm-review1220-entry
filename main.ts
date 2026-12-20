import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke construction: a five-star review that praises the alarm for
// exactly the things ruining the reviewer's life — the debt-collector
// scream, then the snooze button as a negotiation he keeps losing.
const line =
  "Five stars: it screams at 6:30 like I owe it money, and thanks to its snooze button I've negotiated my way to unemployed.";
if (line.length > 140) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
