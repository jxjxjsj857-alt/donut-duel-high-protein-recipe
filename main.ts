// Donut Duel entry for make.fun: one complete high-protein donut recipe
// for 1 kg of high-protein flour. Writes the recipe (at most 1000
// characters) to /output/entry.txt. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `High-Protein Donuts — 1 kg Flour

Dough: 1000 g bread flour, 12 g instant yeast, 120 g sugar, 15 g salt, 2 eggs (100 g), 450 ml warm milk (38°C), 80 g soft butter.
Mix flour, yeast, sugar and salt; add eggs and milk; rest 20 min, then knead 8 min, add butter, knead 8 min more until smooth and elastic.
First rise: 60 min at 26°C until doubled. Roll 1.5 cm thick, cut 8 cm rings, rest 30 min until puffy.
Fry at 175°C, 60–75 sec per side, until deep golden and pillowy; drain 1 min on a rack.
Toppings: (1) Vanilla glaze — 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar — 150 g sugar, 2 tsp cinnamon; toss hot donuts.
Tips: (1) Keep oil at 175°C — cooler oil soaks in grease, hotter burns the outside while the inside stays raw. (2) Do not over-proof: puffy, not wobbly, or rings collapse in the fryer. (3) Knead until the dough passes the windowpane test — strong flour needs full gluten development, then a rest, or donuts turn tough instead of soft.`;

// The gate only accepts UTF-8 text of 1 to 1000 characters, not only
// whitespace. Fail loudly instead of writing an entry that cannot win.
if (RECIPE.trim().length === 0 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}.`);
}

// The judge's first criterion is completeness: exact amounts, timed
// steps, two toppings and three tips. Refuse to write a recipe that
// lost a required part in editing.
for (const part of ["1000 g", "Toppings:", "Tips:"]) {
  if (!RECIPE.includes(part)) {
    throw new Error(`Recipe is missing required part: ${part}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");

// Read back and confirm the file holds exactly the recipe, so a partial
// or failed write cannot pass silently.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== RECIPE) {
  throw new Error("Wrote entry.txt but its content differs.");
}
if (written.length > 1000) {
  throw new Error(`Wrote entry.txt over the 1000-character gate: ${written.length}.`);
}
console.log(`Wrote ${RECIPE.length}-character recipe to ${outDir}/entry.txt`);
