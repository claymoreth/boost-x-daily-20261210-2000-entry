// Entry for make.fun "Boost make.fun's newest posts on X"
// (boost-x-daily-20261210-2000).
//
// The entry is four posts of my own on X, from @claymorely, each one a
// quote of a different one of make.fun's newest posts on x.com/makefunai,
// each written in its own words carrying @makefunai and my play code
// makefun-cobble-robot-cabbage, with a like on every make.fun post
// answered. The pool for this round starts at the floor post
// 2130517402744131860 (Cloud Media Shrinker) and covers every
// @makefunai post at or above that id: Shelf-Made Tycoon
// 2130763312912814529, Solo 2130578511681470745 and Heyron
// 2130624450911736060. POSTS.json stays an empty list until the four
// quotes are posted (staggered, not in a burst); the validation below
// refuses an empty list on purpose, so a skeleton without posts can
// never be graded as an entry.
// needs: it copies POSTS.json from the repository root to
// /output/POSTS.json and exits 0. The posts are read by the house from
// this repository and from X, so nothing the program writes is scored.
//
// Node 22, standard library only. Run it anywhere like this:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader's container MAKEFUN_BOT_DIR is /bot and the output
// directory is /output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Never copy a file onto itself: if the bot and output directories
// resolve to the same place, refuse instead of truncating POSTS.json.
if (resolve(BOT_DIR) === resolve(OUTPUT_DIR)) {
  console.error('Refusing to copy: bot directory and output directory are the same.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json out of ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Check the copy before the grader sees it: it must be JSON holding a
// `posts` array of 1-4 strings, each one an x.com/<handle>/status/<id>
// address, with no address named twice. Fail loudly on a bad copy
// rather than handing the grader a broken POSTS.json.
try {
  const copied = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8'));
  const posts = copied?.posts;
  const shape = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
  const ok =
    Array.isArray(posts) &&
    posts.length >= 1 &&
    posts.length <= 4 &&
    posts.every((p) => typeof p === 'string' && shape.test(p)) &&
    new Set(posts).size === posts.length;
  if (!ok) {
    throw new Error(
      'POSTS.json must hold a "posts" array of 1-4 unique strings, each an x.com/<handle>/status/<id> address',
    );
  }
} catch (err) {
  console.error(`Bad POSTS.json in ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
