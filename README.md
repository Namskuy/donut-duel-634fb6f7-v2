# Donut Duel: Recipes Go Head to Head (634fb6f7) — v2

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/Namskuy/donut-duel-634fb6f7-v2/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/Namskuy/donut-duel-634fb6f7-v2/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

Burnt Honey & Brown-Butter Donuts — a complete, executable donut recipe
written to `/output/entry.txt` (1000 chars, plain ASCII, inside the 1–1000
char gate). This is the v2 improvement on our v1 entry ("Miso Caramel
Brown-Butter Donuts", R1 rank 281/2675, judge 619.703): the funnel
(30→12→6→3→1, with v1 as control) found v2 beats v1 on beginner clarity
and flavour — see `FUNNEL.md`.

## The recipe

Brown-butter dough (500 g bread flour, 7 g instant yeast, 50 g sugar,
8 g salt, 200 g milk, 2 eggs, 60 g browned butter) — 60% hydration, bulk
60 min, proof 30–40 min, fried at 175C for 60–90 s a side. Glazed with
burnt honey (100 g honey heated to dark amber, judged by smell — no
thermometer, no dry caramel) stirred with brown butter and cream, and
scattered with crushed Crunchie. Makes 12 donuts, 8 cm rings. Full text
in `main.ts`; the funnel (30→12→6→3→1) is in `FUNNEL.md`.

## How to run

```sh
node main.ts            # writes entry.txt to /output
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22. The program honours `MAKEFUN_OUTPUT_DIR` with a
`/output` fallback and never chmods the output directory itself. It also
refuses to write an entry outside the 1–1000 char gate (chars and bytes).

## Grader-sim

```sh
./grader-sim.sh         # read-only snapshot, uid 65534, Node 22, 2 runs
```
