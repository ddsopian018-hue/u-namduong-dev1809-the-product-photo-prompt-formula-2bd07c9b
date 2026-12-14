import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "FORMULA swap-only [PRODUCT:name+color]+[MATERIAL]-branch; rest locked:",
  "centered hero, seamless matte-white sweep, soft shadow;",
  "eye-level 3/4-front, 15° down, label-to-camera;",
  "85mm f/8 ISO100 tack-sharp;",
  "large softbox 45° camera-left-above, white fill-card right,",
  "rim-light behind-right;",
  "photorealistic e-commerce, true-color, neutral white-balance,",
  "label sharp/unmirrored; 1:1, fills 75% frame.",
  "GLASS: polarizer+backlight-through-liquid,",
  "no blown highlights hiding label.",
  "POLISHED-METAL: black-cards both sides,",
  "one long strip-highlight, no mirror-glare/fingerprints.",
  "MATTE: raking side-light, texture visible, no sheen.",
  "DARK: lifted exposure, rim separates edges.",
  "NEGATIVE: hands/props/added-or-warped text/logo/clutter/blur.",
].join(" ");

const example = [
  "EXAMPLE stainless-steel chronograph watch, black dial,",
  "polished-metal branch, same locked setup:",
  "centered hero, soft shadow, black-cards both sides,",
  "one strip-highlight tracing case,",
  "zero mirror-glare/fingerprints, brushed bracelet-links distinct,",
  "dial-text legible, true-color, 1:1, fills 75% frame.",
].join(" ");

/* Material-aware branches lock every photographic decision; only product and material swap. */
const text = formula + "\n" + example + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
