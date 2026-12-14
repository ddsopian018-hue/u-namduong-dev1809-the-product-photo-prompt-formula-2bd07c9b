import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "FORMULA (swap [PRODUCT], choose [MATERIAL] branch, rest locked): Studio photo of [PRODUCT:name+color], centered hero, seamless matte-white sweep, soft shadow, eye-level 3/4-front 15°-down, label-to-camera, 85mm f/8 ISO100 tack-sharp, softbox 45°-left-above, fill-card right, rim behind-right, photorealistic e-commerce, true-color, white-balance neutral, label-text sharp/unmirrored, 1:1, fills-75%-frame. [MATERIAL: glass→polarizer+backlight-through-liquid, no blown highlights hiding label; polished-metal→black-cards both-sides, one long strip-highlight, no mirror-glare/fingerprints; matte→raking side-light shows texture, no sheen; dark→lift-exposure, rim separates edges]. Negative: hands, props, added/warped text/logo, clutter, blur.",
  "EXAMPLE (hardest—polished metal): stainless-steel chronograph watch, black dial, centered hero, matte-white sweep, soft shadow beneath, eye-level 3/4-front 15°-down, 85mm f/8, softbox 45°-left, black-cards both-sides, one strip-highlight tracing case, zero mirror-glare/fingerprints, brushed bracelet links distinct, dial-text legible, true-color, 1:1, fills-75%-frame.",
].join("\n");

/* Material decides the lighting branch; every other slot stays locked. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
