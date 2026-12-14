import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  "FORMULA: Studio e-commerce photo of [PRODUCT + COLOR/MATERIAL], centered at [ANGLE: 45° three-quarter / straight-on], on [BACKGROUND: seamless matte ____], lit by [LIGHT: large softbox upper-left + white bounce fill], shot on [LENS: 85mm, f/8], [STYLE: clean premium catalog], sharp label, soft natural shadow, true colors, generous negative space, no props, no text, no hands.";

const example =
  "EXAMPLE: Studio e-commerce photo of a matte sage ceramic mug, centered at 45° three-quarter, on seamless matte warm-white, lit by large softbox upper-left + white bounce fill, shot on 85mm, f/8, clean premium catalog, sharp glaze detail, soft natural shadow, true colors, generous negative space, no props, no text, no hands.";

const entry = formula + "\n" + example + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
