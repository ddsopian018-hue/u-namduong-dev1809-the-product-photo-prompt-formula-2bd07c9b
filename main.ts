import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "FORMULA (swap only [PRODUCT]): Studio photo of [PRODUCT: name+material+color], centered hero on [BACKGROUND: seamless matte-white sweep, soft shadow], [ANGLE: 3/4 front, eye-level, 15° down, label to camera], [LENS: 85mm, f/8, ISO100, tack-sharp front-to-back], [LIGHT: large softbox 45° camera-left+above, white fill card right, thin rim behind-right], [STYLE: clean photorealistic e-commerce, true color, 1:1, fills 75% frame]. Negative: no hands, props, added text, warped logo/edges, glare, clutter, blur.",
  "EXAMPLE: Studio photo of amber glass serum dropper bottle, black pipette cap, centered hero on seamless matte-white sweep, soft shadow under base, 3/4 front 15° down, 85mm f/8, softbox 45° left, fill right, rim behind, clean e-commerce, 1:1, fills 75% frame.",
].join("\n");

/* Swap only the product slot; every photographic decision stays locked. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
