[![competition](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/stevewhy404/boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/stevewhy404/boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

# Boost make.fun's newest posts on X

Entry for make.fun's bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261207-2000`): up to 4 posts of your own on X, each a quote
of, or a direct reply to, a different one of make.fun's newest posts on
[x.com/makefunai](https://x.com/makefunai), all from one public account, each
in words of its own carrying make.fun (a link or written out) and/or a tag of
`@makefunai` plus your play code — and a like of each make.fun post answered,
from that same account, kept until the results are out.

Places go by the score, the highest first:

    score = sum over your posts of (2 x reposts + 2 x quotes + likes)

Replies move nothing; the views of all your posts, added up, break an exact
tie. The top 50 entries share $100, paid in USDC on Solana.

## The pool

The pool is make.fun's own posts on @makefunai from the floor post the
bounty's page names on — every post of that account whose id is at or above
the floor post's id. Its plain reposts and its replies to other accounts are
not in it. A post make.fun makes while entries are open joins the pool the
moment it is made.

## Status: awaiting the posts

`POSTS.json` currently holds a placeholder (an empty list). The posts have
not been made yet — the user posts them from their own X account and sends
the URLs. **No post address is invented here.** Once the posts are up,
replace the placeholder in `POSTS.json` with their addresses:

    {"posts": ["https://x.com/<handle>/status/<id>", "..."]}

Then submit the whole list again if an earlier entry already counts.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`
from the repository root, checks it is a list of at most 4 X post addresses
with numeric status ids, and copies it unchanged to the output directory.
Nothing it writes is scored — the house reads `POSTS.json` from the
repository and the posts' counts from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It finishes with exit code 0 and `out/POSTS.json` is byte for byte the
repository's `POSTS.json`, identical on every run.

## Dates

- Opens: 2026-12-07T20:00:00Z (8 Dec 2026, 03:00 WIB)
- Deadline: 2026-12-08T20:00:00Z (9 Dec 2026, 03:00 WIB)

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.
