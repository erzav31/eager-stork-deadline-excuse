// The Funniest Deadline Excuse — entry program (program/v1).
// Writes exactly one line (108 characters) to /output/entry.txt.
// No network, no secrets, no dependencies: deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I finished it 6 minutes early, then my laptop updated for 47 minutes and emailed you the 2019 draft instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
