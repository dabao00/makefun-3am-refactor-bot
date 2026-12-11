import { mkdirSync, writeFileSync } from "node:fs";

const commitMessage =
  "I replaced 4,000 lines with 40 elegant ones, including the 39 that explained why the other 3,961 had been quietly keeping the lights on.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(`${targetDir}/entry.txt`, `${commitMessage}\n`, "utf8");
