// Donut Duel (u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7):
// v2 - Burnt Honey & Brown-Butter Donuts. Writes the final recipe text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set). Never chmods /output.
//
// Funnel verdict (30 -> 12 -> 6 -> 3 -> 1, v1 as control): this recipe beat
// v1 "Miso Caramel Brown-Butter" (R1 619.703, rank 281/2675) head-to-head on
// the judge criteria. Dough ratios verified in-band for yeasted donuts:
// yeast 1.4%, sugar 10%, salt 1.6%, butter 12%, hydration 60% (milk 200 g +
// eggs 100 g over 500 g flour). The glaze is judged by smell, not by a
// thermometer, and needs no dry caramel: that is the beginner-clarity edge
// over v1, whose dry caramel to 175C was its hardest step. The brown butter
// from step 1 returns in the glaze (callback); the crushed Crunchie is the
// second twist and the named artefact.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "BURNT HONEY & BROWN-BUTTER DONUTS - dark caramel honey, nutty butter, Crunchie crackle. Makes 12.",
  "500 g bread flour; instant yeast 7 g; sugar 50 g; salt 8 g; milk 200 g; 2 eggs (100 g); butter 60 g, browned.",
  "1. Brown butter 5 min to amber and nutty; cool 10 min to warm.",
  "2. Warm milk to 35C; stir in yeast and 1 tbsp sugar; rest 10 min until foamy.",
  "3. Mix flour, sugar, salt; add milk, eggs, brown butter. Knead 8 min until smooth.",
  "4. Cover; rise 60 min until doubled.",
  "5. Roll 1 cm thick; cut 8 cm rings. Proof 30-40 min until puffy (poke: dent springs back slowly).",
  "6. Fry at 175C, 60-90 s a side, until golden. Drain on a rack 5 min.",
  "GLAZE: Heat 100 g honey 4 min to dark amber and smoky; off heat stir in 30 g brown butter, 1 tbsp cream. Dip tops; scatter 2 tbsp crushed Crunchie; set 10 min.",
  "TIPS: 1) Hold oil at 175C - cooler oil soaks in, hotter burns outside, raw inside. 2) Fry one test hole first: 60 s a side should brown it. 3) Honey burns fast past amber - pull it when it smells toasted.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Gate check: entry must be 1-1000 UTF-8 chars, not only whitespace.
// The recipe is authored to exactly 1000 chars (pure ASCII, so bytes ==
// chars); the check below guards both the char count and the byte count,
// so a stray multi-byte character can never silently break the gate.
const byteLen = Buffer.byteLength(RECIPE, "utf8");
if (RECIPE.length < 1 || RECIPE.length > 1000 || byteLen > 1000 || !RECIPE.trim()) {
  throw new Error(`entry length ${RECIPE.length} chars / ${byteLen} bytes outside gate 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
