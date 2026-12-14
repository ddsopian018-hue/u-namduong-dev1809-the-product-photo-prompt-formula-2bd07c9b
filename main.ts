/* Product Photo Prompt Formula: material-aware slots (glass/metal/matte/dark), one filled steel-watch example, under 120 words total. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const formula = [
  "FORMULA: Studio e-commerce photo of [PRODUCT],",
  "[ANGLE], on [BACKGROUND], lit by [LIGHTING],",
  "surface handling:",
  "if glass, add 'soft edge glow,",
  "no harsh reflections';",
  "if polished metal, add 'clean gradient reflections,",
  "brushed highlights';",
  "if matte, add 'even diffuse light,",
  "true color, no shine';",
  "if dark/black, add 'rim light separation,",
  "lifted shadows, visible texture';",
  "then add 'sharp focus on [KEY DETAIL],",
  "realistic scale beside [PROP],",
  "shadow, color-accurate, no text, no watermark,",
  "premium catalog quality.'",
].join(" ");
const example = [
  "EXAMPLE: Studio e-commerce photo of",
  "a steel chronograph watch, three-quarter angle,",
  "on matte white background, lit by soft window light,",
  "clean gradient reflections on polished steel,",
  "brushed highlights, sharp focus on dial and crown,",
  "beside a coin for scale, shadow, color-accurate,",
  "premium catalog quality.",
].join(" ");
const text = formula + "\n" + example;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
