# The Funniest One-Line Excuse Your Cat Gave for Knocking It Over

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/aangerk/cat-knocked-20261221/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/aangerk/cat-knocked-20261221/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)

One line, in the cat's own voice, excusing the knock-over — and not
sorry about it. See the bounty:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412

## The entry

> I didn't knock over your full glass of red wine; I signed the rug with it — you left my pen 2cm from the table edge for 40 minutes.

## Why this line

- **Concrete specifics, no clichés:** a full glass of red wine, 2cm
  from the edge, for 40 minutes — no generic gravity, physics, or
  sunbeam excuse.
- **The twist reframes the crime:** the spill isn't damage, it's a
  signature on the rug, and the glass was the cat's pen — the wine
  detail pays off in the stain.
- **Not-sorry cat voice:** flat denial up front, then blame handed
  back to the owner for leaving the "pen" there.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of at most 279 characters
(280 with the trailing newline, inside the gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, well under the 280-character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
