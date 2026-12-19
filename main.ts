// Group-chat ceasefire line, drafted for a 25-word ceiling.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ceasefireLine =
  "Great news: I've screenshot this entire argument for the wedding slideshow, so whoever stops talking first gets cropped out.";

const tally = ceasefireLine.split(/\s+/).filter(Boolean).length;
if (tally > 25) throw new Error(`ceasefire line runs ${tally} words, over the limit`);
if (ceasefireLine.includes("\n")) throw new Error("ceasefire line must stay on one line");

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
writeFileSync(targetFile, ceasefireLine + "\n", "utf8");
const ceasefireBack = readFileSync(targetFile, "utf8").trim();
if (ceasefireBack !== ceasefireLine) throw new Error("ceasefire read-back mismatch");
console.log(ceasefireLine);
console.log(`word tally: ${tally}`);
