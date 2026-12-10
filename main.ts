// Entry for make.fun bounty "One Sentence to Grow AgentQuest"
// (https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
// Writes one sentence — the best idea for growing AgentQuest — to /output/entry.txt.
// Deterministic: every run writes exactly the same sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Let a badge be minted only when the minter brings a friend who has not checked in today, so every new mint also creates one more daily check-in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
