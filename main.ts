import { mkdirSync, writeFileSync } from "node:fs";

const commitMessage =
  "I replaced 4,000 lines with 40 elegant ones, including the 39 that explained why the other 3,961 had been quietly keeping the lights on.";

// Runtime guard: refuse to write anything that would break the contest gate
// (1–160 chars, exactly one sentence, single clean line).
const violations: string[] = [];
if (commitMessage.length === 0) violations.push("entry is empty");
if (commitMessage.length > 160)
  violations.push(`entry is ${commitMessage.length} chars, gate allows at most 160`);
if (commitMessage !== commitMessage.trim())
  violations.push("entry has leading or trailing whitespace");
if (/[\n\r\t]/.test(commitMessage))
  violations.push("entry contains a newline or tab character");
if (violations.length > 0) {
  console.error(`entry validation failed: ${violations.join("; ")}`);
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(`${targetDir}/entry.txt`, `${commitMessage}\n`, "utf8");
