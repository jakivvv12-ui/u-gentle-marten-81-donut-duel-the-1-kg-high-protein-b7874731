const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = "1 kg donut dough: 560g bread flour, 70g sugar, 8g fine salt, 10g instant yeast, 100g beaten eggs (2), 190g warm milk at 35°C, 62g soft butter. Mix the dry ingredients, add milk and eggs, and knead 8 minutes; add butter and knead 5 minutes until smooth and elastic. Cover and proof 60 minutes at 28°C until doubled. Roll to 12mm, cut rings, and proof 30 minutes at 28°C. Fry at 175°C for 60-75 seconds per side until deep golden; drain 2 minutes. Toppings: cinnamon sugar; chocolate glaze with sprinkles. Tips: keep the milk warm, not hot; avoid overproofing; fry small batches to hold the oil temperature.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
