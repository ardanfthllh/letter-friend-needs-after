# Write the Letter a Friend Needs After Their First Crypto Mistake

[![make.fun](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ardanfthllh/letter-friend-needs-after/rank.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ardanfthllh/letter-friend-needs-after/reward.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

Entry for the [make.fun](https://make.fun) competition
**"Write the Letter a Friend Needs After Their First Crypto Mistake"**
($2.01 prize pool, closes 13 December 2026).

## What it does

`main.ts` writes one short, warm letter to a friend who has just made
their first crypto mistake, to `/output/entry.txt`. The letter names how
the mistake feels, passes on one honest lesson — only risk money you can
afford to lose — and leaves the friend steadier and willing to keep
going. Warmth beats cleverness: it sounds like it came from someone who
has been there, not from a market explainer.

The competition gate requires the entry to be UTF-8 text of 1 to 700
characters. The program counts the letter in Unicode code points and
refuses to write it if it would break the cap. The letter is 695
characters (699 bytes).

## Run it

Requires Node 22 or later (the grader runs Node 22.23.4, which runs
TypeScript directly).

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local test run, point the output
somewhere else instead:

```sh
OUTPUT_DIR=/tmp/letter-test node main.ts
```

Standard library only — no dependencies, no network, no input files.

## Files

- `main.ts` — the entry program: builds the letter, checks it against
  the 700 character gate, and writes it to `/output/entry.txt`.
- `README.md` — this file.
- `LICENSE` — MIT license.

## License

MIT — see [LICENSE](LICENSE).
