// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Writes the entry — one funny one-line excuse, up to 280 characters — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), with no trailing newline.
//
// Node 22, standard library only. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 16 brainstormed candidates and scored
// against the judge's criteria (on-subject, comic payoff, specificity).
// See ../candidates.md for the full bracket.
const LINE =
  'I read your three paragraphs out loud to my cat, and she walked away halfway through, so I took it as a group decision and sent "k".';

// Bounty guardrails: one line, 1-280 characters, valid UTF-8.
function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.length > 280) {
    throw new Error(
      `entry is ${line.length} characters, over the 280 limit ` +
        `(bounty rule: one line, up to 280 characters)`,
    );
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // Valid UTF-8: a lone surrogate would fail the round-trip.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not valid UTF-8");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
