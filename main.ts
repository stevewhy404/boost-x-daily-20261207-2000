// Entry program for the make.fun Boost-X bounty boost-x-daily-20261207-2000
// (Node 22, standard library only, no network, no clock, no files outside
// the repository). It reads POSTS.json from the repository root and writes
// it unchanged to the output directory, then exits 0.
//
// The entry itself is the posts: up to 4 of your own posts on X, each a
// quote of, or a direct reply to, a different one of make.fun's newest
// posts on x.com/makefunai, with make.fun or @makefunai and your play code
// in each one's own words, and a like of each make.fun post answered from
// the same account. The house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X; nothing this program writes is
// scored. Score = sum over the posts of (2 x reposts + 2 x quotes + likes).
//
// POSTS.json currently holds a placeholder (an empty list): fill it with
// the real post addresses before submitting, in the form
//   {"posts": ["https://x.com/<handle>/status/<id>", ...]}
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  console.error(`POSTS.json at ${sourcePath} is not valid JSON`);
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object of the form {"posts": [...]}');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length > 4) {
  console.error(`POSTS.json names ${posts.length} posts; at most 4 are allowed`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(post)) {
    console.error(`POSTS.json holds an entry that is not an X post address: ${String(post)}`);
    process.exit(1);
  }
  // An X post address names the post by its numeric id only:
  // https://x.com/<handle>/status/<digits> (optionally /i/web/status/<digits>).
  const idMatch = post.match(/\/status\/(\d+)/);
  if (!idMatch) {
    console.error(`POSTS.json holds an X address with no numeric status id: ${post}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');
