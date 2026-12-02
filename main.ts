// u-azazex-sell-sunscreen-to-a-vampire-77171bae entry (Node 22, standard library only).
//
// A single original funny line: the one line that gets a vampire to buy
// sunscreen. This program writes that line, and nothing else, to
// /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 199 characters, one line, not only whitespace.
//
// The judge weighs, most important first: on-subject (sunscreen and vampire
// both unmistakable), funnier (a sharp twist on the vampire's problem, not a
// bolted-on pun), more convincing (the vampire would actually buy), more
// original (fresh angle, not the standard coffin, mirror or garlic joke),
// tighter craft (one breath, every word earning its place).
//
// Draft 1 (CHOSEN — never seen a noon): the vampire's problem reframed as
// missing midday life rather than burning. He has never seen a noon in six
// centuries; the sunscreen is the first daylight he can afford; the punch
// lands on the last words, a vampire staying for lunch, in the sun.
//   "Six centuries a vampire and I have never seen a noon — this sunscreen
//   is the first daylight I can afford, so I will take the bottle and stay
//   for lunch."
//
// Draft 2 (peace treaty + first tan):
//   "The sun has wanted me dead since 1423, but this sunscreen is our peace
//   treaty — a vampire's first tan starts today, so I will take the bottle
//   and a lounger."
//
// Draft 3 (first day off):
//   "I have been a vampire for six centuries and the sun still sends me to
//   bed at dawn — this sunscreen is my first day off, so I will take the
//   bottle and a sun lounger."
//
// Draft 4 (first ticket to daylight):
//   "Six hundred years a vampire and never once a tan — this sunscreen is my
//   first ticket to daylight, so I will take two bottles and a beach towel."
//
// Draft 5 (noon + peace treaty combined):
//   "Six centuries a vampire and I have never seen a noon — this sunscreen
//   is my peace treaty with the sun, so I will take the bottle, a lounger,
//   and my first tan."
//
// Why draft 1 wins: humour first — "never seen a noon" is the sharpest
// single twist, and "stay for lunch" lands the laugh on the last words.
// Convincing — the sunscreen is "the first daylight I can afford" and the
// line ends on a purchase, "I will take the bottle". Original — no coffin,
// no mirror, no garlic, no fang pun; the vampire wants lunch in the sun,
// not a stake through the heart. Craft — 151 characters, one flowing
// sentence, every word earning its place.
// Verified: 151 code points, 153 bytes, one line, no trailing newline; the
// program exits 0 and writes out/entry.txt byte-identical to the line above
// (sha256 4f03f41eab67bde8a61b2165807ab59ad9572560f087b0a40434c1b951a77fc2).
// No personal details anywhere in this file: no name, no account, no date.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// The line, built from named parts so each beat of the joke is its own
// piece: the centuries without noon, the daylight he can afford, and the
// lunch he is staying for.
const NOON =
  'Six centuries a vampire and I have never seen a noon';
const DAYLIGHT =
  'this sunscreen is the first daylight I can afford';
const LUNCH =
  'I will take the bottle and stay for lunch.';

const LINE = `${NOON} — ${DAYLIGHT}, so ${LUNCH}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 199 characters, one line, not only whitespace, and no
// control characters (the sealed scorer reads plain UTF-8 text).
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
const hasControl = [...LINE].some((ch) => ch.codePointAt(0)! < 0x20);
if (
  codePoints < 1 ||
  codePoints > 199 ||
  LINE.includes('\n') ||
  hasControl ||
  !LINE.trim()
) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
