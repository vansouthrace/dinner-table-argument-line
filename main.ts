import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Cilantro tastes like soap, and calling it fresh just means your genes never got the memo.";

// The gate allows 1-180 characters, a single line, UTF-8 text.
if (line.length < 1 || line.length > 180 || line.includes("\n")) {
  throw new Error(`Entry must be a single line of 1-180 characters, got ${line.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
