import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Sorry I'm late: a user said 'quick question,' then pasted 9,000 lines of logs, three screenshots, and 'also, while you're here...'";

if (entry.length >= 180) throw new Error(`entry too long: ${entry.length} >= 180`);
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
