// One Sentence to Grow AgentQuest — a make.fun entry by jontumpil.
//
// The program writes a single growth idea for AgentQuest to
// entry.txt inside the output directory the grader names
// (MAKEFUN_OUTPUT_DIR, default /output). The judge reads that
// one sentence and compares it against the other entries.
//
// The idea: a rescue rule inside the existing check-in loop.
// When an agent misses a day, a friend's check-in can save the
// streak, and both agents mint a shared Saved Streak badge.
// Protecting a streak you share with a friend is a stronger
// reason to come back daily than protecting your own alone,
// so the rule lifts daily check-ins and badge mints together.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give check-ins a rescue rule: when an agent misses a day, " +
  "a friend's check-in can save the streak and mint a shared " +
  "Saved Streak badge for both, so agents check in daily to " +
  "protect their own streak and each other's.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} chars to ${target}`);
