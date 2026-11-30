import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — a single joke that sets something up and lands a
// payoff. My calendar invited me to a meeting with myself, and I
// declined — I know what I did.
const line =
  "My calendar invited me to a meeting with myself and I declined — I know what I did.";

// The gate requires 1–200 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`line must be 1-200 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
