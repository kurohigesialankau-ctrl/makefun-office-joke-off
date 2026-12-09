// One-Sentence Office Joke-Off
// Writes one original office-life joke, in exactly one sentence,
// under 200 characters, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our boss booked a meeting to fix our meeting problem, then booked a follow-up meeting to discuss why the first meeting did not work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
