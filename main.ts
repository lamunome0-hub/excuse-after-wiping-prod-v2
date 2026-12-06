// The Excuse You Blurt Out After Wiping Production — make.fun one-liner entry (v2 rebuild).
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: a blurted excuse in the first second — the speaker opens with
// "In my defense", blames the terminal tab's label, then admits the tab
// was ssh'd into prod, so the excuse itself reveals the real mistake.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `In my defense, the terminal tab said staging, but nobody told me the staging tab was ssh'd into prod.`;

// The gate accepts exactly 1–140 characters on a single line — refuse
// to write anything else rather than submit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
