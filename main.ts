// Entry program for make.fun's boost-x-daily-20261201-0600 bounty (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json at the repository root: the house reads
// that file from the repository and scores the posts by their public repost/quote/like counts.
// This program only has to copy POSTS.json into the output directory and exit 0, twice, with the
// same bytes both times. Nothing it writes is scored.
//
// In the grader's container the repository sits at /bot and the output directory is /output.
// Outside it, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for those paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

const source = join(repoDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`main.ts: could not copy ${source} to ${target}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`main.ts: copied POSTS.json to ${target} (${statSync(target).size} bytes)`);
