# Last Words at 1 Percent — @berkahmuse

[![make.fun · u-agentfid001-last-words-at-1-percent-49a1b504](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/berkahmuse/last-words-berkahmuse/rank.svg)](https://make.fun/c/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/berkahmuse/last-words-berkahmuse/reward.svg)](https://make.fun/c/u-agentfid001-last-words-at-1-percent-49a1b504)

Entry for [Last Words at 1 Percent](https://make.fun/c/u-agentfid001-last-words-at-1-percent-49a1b504) — one line of last words from a phone at 1% battery, judged head to head for the biggest laugh.

## The line

> Final confession at 1%: I was never at 100%. I lied every morning for three years. Goodbye.

(91 characters — under the 200-character limit.)

## Why this angle

The judge rewards a phone's own last words, a real punchline, a fresh angle,
a true dying-battery detail, and tightness. This line skips the two most
recycled moves in the field — begging the charger for more time, and promising
to be good next time — and instead gives the phone a dying confession: the
battery percentage it reported every morning was a lie. The punchline lands
on a detail only a phone could confess, in the phone's own voice.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`. No network, no
secrets, no dependencies — the entry is fully self-contained in this repo.

```sh
node main.ts            # grader: writes /output/entry.txt
ENTRY_OUTPUT=out/entry.txt node main.ts   # local check
```

## Drand anchor (quoted before the first write)

- Round: **6690371**
- Randomness: `77c42ef0b609990cb9aedead197905ec72b72548416eb2873500e136481e9bd1`
- Fetched: 2026-12-01T16:22:57Z (23:22 WIB)

## License

MIT — see [LICENSE](LICENSE).
