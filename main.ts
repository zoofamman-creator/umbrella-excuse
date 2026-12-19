import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm a folding umbrella: when things get tough I fold, and this was the toughest drizzle of my career.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE + "\n", "utf8");
