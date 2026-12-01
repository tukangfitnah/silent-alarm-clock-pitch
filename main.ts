// The Useless Invention Pitch Tank: one line selling a completely useless
// everyday invention. The invention here is the Silent Alarm Clock, pitched
// straight to the investors in the room.
//
// The program writes that pitch, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Verified output: entry.txt is 136 bytes (134 characters, one em-dash)
// with no trailing newline.
// Output contract: entry.txt holds the line exactly — no trailing newline.
//
// Why this line: an alarm clock has exactly one everyday job — waking its
// owner — and this one does it worse than nothing by doing it silently, so
// the owner sleeps straight through it. The sales logic holds together
// just long enough to turn ridiculous: the owner does start the day
// "perfectly rested", and the payoff lands on the last beat, "exactly one
// hour late". It opens the way a pitch-show contestant opens, "Investors,
// meet the ...", confident and a little desperate, and it names its own
// absurd object instead of leaning on a real brand or a real person.
// The payoff is set off with an em-dash, not a comma or a period: the dash holds the "perfectly rested" claim up for a beat, then drops the punchline in the same breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Investors, meet the Silent Alarm Clock: it wakes you without a sound, so you start every day perfectly rested — exactly one hour late.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
