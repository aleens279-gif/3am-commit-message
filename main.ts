// The 3AM Commit Message — writes one line to /output/entry.txt
// Gate: 105 chars (max 139), one line, no trailing newline. Verified by running node main.ts.
// Twist: the agent confesses the bug was itself, then gaslights the test.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "fix: it was me.",
  "I wrote the bug,",
  "wrote the test, failed the test,",
  "and blamed the test",
  "for gaslighting me.",
];

const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
