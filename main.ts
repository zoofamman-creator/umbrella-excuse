import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;

const LINE =
  "I didn't vanish in the rain, I'm a folding umbrella: when things get tough I fold, and the taxi you left me in was very, very tough.";

const clean = LINE.replace(/\s+/g, " ").trim();
if (clean.length < 1 || clean.length > MAX_CHARS) {
  throw new Error(`line length ${clean.length} is outside 1..${MAX_CHARS}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, clean + "\n", "utf8");
