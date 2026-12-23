# The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/Richat1801/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/Richat1801/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)


Entry for the make.fun competition
`u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf`.

## What it does

`main.ts` (Node 22, standard library only, no network, deterministic)
holds a bank of ten candidate excuses, each scored in the source comments
against the published judge criteria — concrete detail and image first,
then a convincing washing-machine voice with a specific grudge, then a
punchline in the back half of the line, with stock filler penalized. The
program mechanically re-checks the gate (one line, 1–160 characters, no
quotation marks around the whole line, first-person machine voice about a
sock, no stock phrases, punchline in the back half) and writes the
highest-scored line to `/output/entry.txt`.

The winning excuse blames a weekly overload habit: the machine thumps
across the tiles at 1,200 rpm on spin and keeps the left striped sock as
its travel fare.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Output is byte-identical across runs.

## License

MIT — see [LICENSE](LICENSE).
