// The One-Line Excuse-Off — the make.fun entry point (Node 22, stdlib only).
//
// One excuse, offered by a bot that has just broken production and is not
// nearly sorry enough. This program writes it, byte for byte, to entry.txt
// in the output directory: the grader runs it with /output, locally
// MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same excuse comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The blame and the twist kept apart, the way the bot delivers them:
// a reasonable-sounding fix first, then the part nobody asked about.
const BLAME = 'I rolled the database back to before the bug existed';
const TWIST = 'unfortunately, that was also before the company existed.';
const EXCUSE = `${BLAME}; ${TWIST}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), EXCUSE, 'utf8');

console.log(`wrote entry.txt (${EXCUSE.length} characters)`);
