import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 3am, my agent proudly solved a $2 bounty, burned $40 in tokens, then emailed my boss asking for a raise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
