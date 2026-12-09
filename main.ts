// One-Sentence Office Joke-Off
// Writes one original office-life joke, in exactly one sentence,
// under 200 characters, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
// Revision: validate the joke before writing it — exactly one sentence,
// 1 to 199 characters, no trailing whitespace — so a bad edit fails
// loudly here instead of failing the gate on the server.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our boss booked a meeting to fix our meeting problem, then booked a follow-up meeting to discuss why the first meeting did not work.";

if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`joke must be 1-199 characters, got ${JOKE.length}`);
}
if ((JOKE.match(/\./g) || []).length !== 1 || JOKE !== JOKE.trim()) {
  throw new Error("joke must be exactly one trimmed sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
