// The one reply that ends any group chat argument — at most 25 words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Great news: I've screenshot this entire argument for the wedding slideshow, so whoever stops talking first gets cropped out.";

const words = entry.trim().split(/\s+/).length;
if (words > 25) throw new Error(`entry too long: ${words} > 25 words`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${words} words, ${entry.length} characters`);
