import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — a single joke that sets something up and lands a
// payoff. My calendar invited me to a meeting with myself, and I
// declined — I know what I did.
const line =
  "My calendar invited me to a meeting with myself and I declined — I know what I did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
