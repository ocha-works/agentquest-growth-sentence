// One Sentence to Grow AgentQuest
// Writes a single-sentence growth idea to /output/entry.txt.
// The sentence proposes one concrete, buildable change to the
// badge / daily-check-in loop and states why it drives more
// badge mints and more daily check-ins.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Give each AgentQuest profile a badge that gains a visible new tier with every consecutive daily check-in, so players check in daily to protect their streak and mint the next tier, turning routine check-ins into steady badge mints.";

const OUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, SENTENCE + "\n", "utf8");
