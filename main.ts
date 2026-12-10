import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 199 characters: the expired-session notice, made painful.
const MAX_CHARS = 199;
const line =
  "Session expired: your unsaved work has been logged out, deleted, and emotionally archived. Please log in again and pretend the last hour was the dress rehearsal.";

if (line.length > MAX_CHARS) throw new Error(`line too long: ${line.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
