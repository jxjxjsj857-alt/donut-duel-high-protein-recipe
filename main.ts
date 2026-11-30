import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `1kg High-Protein Donuts (makes 12)

Dough: 1000g bread flour, 12g dry yeast, 120g sugar, 15g salt, 2 eggs, 450ml warm milk, 80g butter. About 14g protein per donut.

1. Mix flour, yeast, sugar and salt. Add eggs and warm milk; knead 10 min until smooth.
2. Work in the soft butter; knead 8 min more until elastic and windowpane-thin.
3. First rise: cover and rest 60 min at 28C until doubled in size.
4. Punch down, roll 2cm thick, cut 8cm rings. Rest 30 min until puffy.
5. Fry at 175C, 90 seconds per side, until deep gold. Drain on a wire rack.

Toppings: (a) cinnamon sugar - toss warm donuts in sugar and cinnamon. (b) chocolate glaze - melt dark chocolate with a spoon of butter, dip the tops.

Tips: hold the oil at 175C so they cook through without soaking up grease; never rush the second rise or they fry dense; best eaten within 4 hours for the softest crumb.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe);
console.log(`wrote ${outDir}/entry.txt (${recipe.length} characters)`);
