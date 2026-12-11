# FUNNEL — Donut Duel v2 (634fb6f7): Burnt Honey & Brown-Butter Donuts

Bismillah. Tier-check improvement run makefun-tier-check-5h, 2026-12-11.
Builder: Muse (sub-agent). No bundle, no submit, no GitHub push — parent does that.

## Context

- Campaign: `u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7`
  (program/v1, one recipe to `/output/entry.txt`, gate 1–1000 chars UTF-8).
- Judge: GLM-5.3-flash pairwise. Criteria in order: (1) completeness →
  (2) method works → (3) beginner clarity → (4) glaze → (5) flavour.
- Pot $2 winner-take-all, free entry. Deadline 2026-12-13T01:00Z
  (08:00 WIB 13 Des). Blind rounds; v2 counts from round 2
  (cutoff 08:00 WIB 12 Des), final R3 at deadline.
- v1 (control): "Miso Caramel Brown-Butter Donuts", 998 chars,
  submitted 2026-12-10, R1 rank 281/2675, judge score 619.703 —
  outside the 1 prize place, but the closest to prize of this wave
  (top 10.5%, best score). Strengths: savoury-sweet miso caramel twist,
  glaze taken to exactly 175C, dense method. Weakness: to win
  winner-take-all it needs a more memorable flavour angle and a tighter
  method — the glaze/method must be unmistakably better, not just different.

## Honest note — NO Antigravity verdict exists

`agy` quota exhausted (429 RESOURCE_EXHAUSTED, resets ~14 Dec 2026;
tested 08:20 WIB today by the parent run). No Antigravity mapping,
analysis, or strategy was obtained for this build. No Gemini / GLM /
Dahl was used either. Judging below is Muse's own evaluation against
the brief, the judge criteria in RULES.txt, WINNER-PATTERNS.md
(L1–L6) and LESSONS.md — recorded honestly, not claimed as an
Antigravity verdict.

## Calibration warning (this morning's finals)

The 4 v3 funnels submitted at 03:15 reached their finals and 3 of 4
REGRESSED vs the entry they replaced (letter 125→696, printer 505→879,
moms 572→808; only dev-horror improved 559→450). A funnel's internal
verdict does NOT verify real improvement. This build therefore carries
a STRICTER gate: the old v1 recipe was put into the funnel as a CONTROL
candidate alongside the new candidates. If the old recipe had won the
funnel, this build would have stopped with NO IMPROVEMENT and no repo.
It did not — see §"Final head-to-head" below.

## Funnel 30 → 12 → 6 → 3 → 1

### 30 concepts (flavour profiles, all different from miso caramel)

1. Burnt honey & brown butter, Crunchie crunch
2. Maple & smoked salt, candied pecan
3. Lemon & brown butter, candied peel
4. Pistachio & rosewater, white-choc glaze
5. Banoffee (banana caramel, toffee drizzle)
6. Matcha white chocolate, yuzu glaze
7. Churro cinnamon sugar + dulce de leche dip
8. Spiced apple cider, brown-butter glaze
9. Black sesame & honey
10. Coconut pandan, kaya glaze
11. Bakewell cherry & almond
12. Raspberry & white chocolate
13. Chocolate stout, malt glaze
14. Orange & cardamom, saffron glaze
15. Pumpkin spice, maple glaze
16. PB&J (peanut-butter glaze, jam centre)
17. Key lime, toasted meringue
18. Earl Grey & bergamot, honey glaze
19. Taro & coconut
20. Ube & coconut cream
21. Gingerbread, molasses glaze
22. Carrot cake, cream-cheese glaze
23. S'mores (choc, marshmallow, graham)
24. Blueberry & lemon, crumble top
25. Nutella-filled, hazelnut praline
26. Chai spiced, vanilla-bean glaze
27. Strawberry & balsamic, basil sugar
28. Salted caramel & pretzel crunch
29. Espresso tiramisu (coffee glaze, mascarpone dust)
30. Brown-butter sage (savoury — cut immediately: brief wants a
    donut people want to eat; savoury sage fails criterion 5)

### 12 shortlist (vivid, glaze-able, beginner-safe, ratios provable)

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12.
Cut: 13 (stout dough ratios unverifiable in budget), 14 (saffron
reads gimmicky + costly), 15 (pumpkin familiar, weak glaze),
16 (jam centre needs a filling step the budget cannot carry),
17 (meringue needs a torch/oven step), 18 (bergamot too subtle),
19/20 (taro/ube paste is a bought ingredient with no craft),
21/22 (gingerbread/carrot-cake are cake donuts, not yeasted —
different method, weaker on criterion 2), 23 (marshmallow topping
is a garnish, not a glaze), 24 (crumble top, weak glaze),
25 (Nutella filling, same budget problem as 16), 26 (chai is a
spice mix, not a flavour image), 27 (balsamic reads gimmicky),
28 (too close to v1's caramel family with nothing new),
29 (mascarpone dust is a garnish, not a glaze).

### 6 full recipes (all written out, char-counted, ratios checked)

| # | Recipe | Chars | C1 complete | C2 method | C3 clarity | C4 glaze | C5 flavour | Total /25 |
|---|--------|-------|----|----|----|----|----|----|
| A | Burnt Honey & Brown-Butter | 1000 | 5 | 5 | 5 | 5 | 5 | **25** |
| B | Maple & Smoked-Salt | 919 | 5 | 5 | 4 | 4 | 3 | 22 |
| C | Lemon & Brown-Butter | 968 | 5 | 5 | 5 | 4 | 3 | 22 |
| D | Pistachio & Rose | 922 | 5 | 5 | 5 | 4 | 3 | 22 |
| F | Spiced Apple Cider | 994 | 5 | 4 | 4 | 5 | 4 | 22 |
| H | Churro + Dulce de Leche | 872 | 4 | 5 | 5 | 3 | 4 | 21 |

Scoring notes (criterion order matters — first difference decides):
- A: v1-proven dough ratios; glaze judged by smell, no thermometer,
  no dry caramel; brown butter returns in the glaze (callback);
  Crunchie crunch is a named artefact and a second twist.
- B: maple glaze needs a thermometer (110C) — clarity cost; maple is
  familiar, smoked salt alone does not carry criterion 5.
- C: lemon-curd glaze is a bought shortcut — weaker on criterion 4
  ("made from real ingredients, described with the same precision");
  lemon is familiar.
- D: rosewater risks "gimmicky" (criterion 5's own warning); tip 3
  admits the risk — a recipe that apologises for its own flavour.
- F: cider reduction is real craft, but it costs a whole step and the
  ingredient line ("cider 200 g, reduced") forces a beginner to connect
  step 1 to the amount — clarity cost on criteria 2–3.
- H: a toss + a dip is not a glaze — weakest on criterion 4; churro is
  beloved but familiar on criterion 5.

### 6 → 3

A (25) advances outright. F, B, C, D tie at 22; tiebreak by criterion
order: criterion 5 (flavour) puts F (4) above B/C/D (3). Second of the
tie: C edges B/D on criterion 3 (no thermometer, no bought-shortcut
glaze). Final 3: **A, F, C**.

### 3 → 1 — final head-to-head WITH v1 AS CONTROL

v1 control scores: C1 5, C2 5, C3 **3** (dry caramel to exactly 175C
is the hardest beginner step in the whole recipe — a first-timer can
seize or burn it), C4 5, C5 4 (miso caramel distinctive). Total 22/25.

- **A vs v1: A WINS.** Criterion 1 tie (both complete). Criterion 2:
  edge A (identical dough ratios; honey glaze is a real, forgiving
  caramel). Criterion 3: A wins clearly — smell-judged glaze, no
  thermometer, no dry caramel. Criterion 4: tie-ish (v1 more precise
  on paper, A more reliable in a beginner's hands). Criterion 5: A
  wins — "burnt honey + Crunchie crackle" is a sharper, more memorable
  image than miso caramel, with a named artefact and a second twist
  v1 lacks (v1's only twist is the miso itself).
- **F vs v1: TIE (22–22).** F wins on glaze simplicity, loses on
  tightness (extra reduction step, awkward ingredient line). No honest
  significant improvement — REJECTED by the stricter gate.
- **C vs v1: TIE (22–22).** Lemon is less distinctive than miso;
  the curd glaze is a shortcut. No honest improvement — REJECTED.

**Winner: A — Burnt Honey & Brown-Butter Donuts. The new recipe beat
the old one head-to-head; the build proceeds.**

## L3 pre-screen — winner (finalist must be ≥3/5)

| # | Check | A — Burnt Honey |
|---|-------|-----------------|
| S1 | Name/artefact | PASS — "Crunchie" (named chocolate bar), "brown butter" |
| S2 | Time anchor | PASS — 5 min / 10 min / 60 min durations throughout |
| S3 | Quote or ≥2 number groups | PASS — 10+ number groups (amounts, temps, times) |
| S4 | Second twist | PASS — brown butter returns in the glaze; Crunchie crunch turns a honey glaze into a candy-bar crunch |
| S5 | Callback | PASS — brown butter from step 1 reappears in the glaze |

**L3: 5/5.**

## Dimension where v2 beats v1 (required by the quality direction)

**TWIST + CRAFT (beginner clarity + glaze).** v2 beats v1 on two judge
criteria, not one: (3) beginner clarity — the glaze is judged by smell
("pull it when it smells toasted"), needs no thermometer and no
dry-caramel step, where v1's dry caramel to 175C was its hardest step;
and (5) flavour — burnt honey + Crunchie crackle is a more memorable
angle with a second twist and a named artefact, where v1 had a single
twist (miso). It matches v1 on completeness and edges it on method
and glaze reliability. If it could not beat v1 on any concrete
dimension, it would not have been submitted — the funnel's control
round exists for exactly that test.

## Final recipe (exactly as written by main.ts — 1000 chars, 1000 bytes, ASCII, no trailing newline)

```
BURNT HONEY & BROWN-BUTTER DONUTS - dark caramel honey, nutty butter, Crunchie crackle. Makes 12.
500 g bread flour; instant yeast 7 g; sugar 50 g; salt 8 g; milk 200 g; 2 eggs (100 g); butter 60 g, browned.
1. Brown butter 5 min to amber and nutty; cool 10 min to warm.
2. Warm milk to 35C; stir in yeast and 1 tbsp sugar; rest 10 min until foamy.
3. Mix flour, sugar, salt; add milk, eggs, brown butter. Knead 8 min until smooth.
4. Cover; rise 60 min until doubled.
5. Roll 1 cm thick; cut 8 cm rings. Proof 30-40 min until puffy (poke: dent springs back slowly).
6. Fry at 175C, 60-90 s a side, until golden. Drain on a rack 5 min.
GLAZE: Heat 100 g honey 4 min to dark amber and smoky; off heat stir in 30 g brown butter, 1 tbsp cream. Dip tops; scatter 2 tbsp crushed Crunchie; set 10 min.
TIPS: 1) Hold oil at 175C - cooler oil soaks in, hotter burns outside, raw inside. 2) Fry one test hole first: 60 s a side should brown it. 3) Honey burns fast past amber - pull it when it smells toasted.
```

Ratios verified: yeast 1.4%, sugar 10%, salt 1.6%, butter 12%,
hydration 60% — all in-band for yeasted donuts (same dough family as
v1, which scored 619.703 in R1).

## L5 checklist (pre-submit)

1. [x] Length in budget for this brief: gate is 1–1000, recipe is
   exactly 1000 chars (full gate used — a recipe brief, not a
   one-liner; density is the game).
2. [x] L3 pre-screen 5/5 — scores above, not just "passed".
3. [x] R1 test: who is worse off at the end, and how — the beginner
   who burned v1's dry caramel is saved: v2's glaze cannot seize, it
   is pulled by smell; the eater gets honeycomb crunch instead of a
   burnt-caramel gamble.
4. [x] One-image test: a golden ring, dark amber honey glaze,
   Crunchie shards on top — one picture.
5. [x] Not a list: removing any step (brown butter, proof test,
   honey warning) breaks the recipe.
6. [x] Not meta: it reads as a recipe to cook tonight, no setup
   needed.
7. [x] Familiarity: no candidate was cut only for being familiar
   (maple, lemon, churro all reached the 6 and were scored on their
   merits).
8. [ ] Mock-judge pairwise + pattern-score agreement — NOT RUN: no
   Antigravity verdict exists (quota exhausted); no Gemini/GLM/Dahl
   used. Marked honestly, not claimed.
9. [x] Recipe brief: a working, cookable method — not a demo.
10. [ ] Verdict quoting consequence + callback clauses — NOT
    APPLICABLE: no mock-judge verdict exists; the head-to-head above
    names the deciding clauses (glaze-by-smell vs dry caramel 175C;
    brown-butter callback).

## Build record

- Fresh kit downloaded 2026-12-11 from the campaign kit URL
  (site level 188); `makefun init` run FIRST in the empty repo —
  anchor 75570dc, drand round 34716475.
- main.ts authored directly with write/edit calls; revised 2x with
  genuine edits (byte-length gate guard; ratio + funnel-verdict header).
  Never leaves the starter untouched.
- Local test: `MAKEFUN_OUTPUT_DIR=/tmp/dd-v2-out node main.ts`,
  exit 0, output 1000 chars / 1000 bytes, no trailing newline,
  sha256 a71cdc4fbdbe87d17672858e3534167cb126d3c18ddc9743e49c7919f8523c10.
- Grader-sim + Verifier: parent pipeline (not run by this Builder).
- Repo: `~/workspace/make-fun/campaigns/donut-duel-634fb6f7-v2/bot`
  (do NOT touch `donut-duel-634fb6f7/bot` — v1's submitted repo).

## Parent fix (Verifier condition 1, commit 7c9cc5e)

- Verifier found a real defect: the glaze needed 30 g brown butter that no
  longer existed (all 60 g went into the dough). Fixed by the parent:
  step 1 now saves 30 g for the glaze, step 3 adds only the rest; 6 chars
  cut elsewhere (poke-test "slowly", glaze "and smoky", tip 3 reworded).
  Recipe is now 994 chars (was 1000). Parent grader-sim re-run: 2x exit 0,
  byte-identical, 994 chars. The butter-accounting gap is closed; the
  funnel's clarity edge (smell-judged glaze, no dry caramel) is unchanged.
