import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;

const LINE =
  "I'm a folding umbrella: when things get tough I fold, and nothing is tougher than a rainy day after you left me in a taxi.";

const clean = LINE.replace(/\s+/g, " ").trim();
if (clean.length < 1 || clean.length > MAX_CHARS) {
  throw new Error(`line length ${clean.length} is outside 1..${MAX_CHARS}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, clean + "\n", "utf8");
