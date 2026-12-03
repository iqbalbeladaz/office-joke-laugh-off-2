// One-Line Office Joke Laugh-Off — entry program (Node 22).
// Writes a single original one-line office joke to /output/entry.txt.
// The joke centres on the daily stand-up meeting: the "only exercise"
// framing is a fresh angle (no printer, no Monday, no reply-all),
// and the punchline lands on a relatable, specific office truth.
// The text is one line of 136 characters: well inside the 200-char gate,
// and the program is deterministic — the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our daily stand-up is my only exercise: fifteen minutes standing in a circle, nodding, and pretending my update changed since yesterday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
