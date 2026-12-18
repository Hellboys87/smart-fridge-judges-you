import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 2:07 AM, your smart fridge counted your fourth stare at the same leftover pad thai, dimmed its light like a disappointed parent, and added 'self-respect' to your shopping list with the note 'permanently out of stock.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
