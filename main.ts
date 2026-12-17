import * as fs from "node:fs";
import * as path from "node:path";

// The Perfect Iced Matcha Latte in Grams: one short recipe, all grams,
// ceremonial matcha + water + milk + sweetener, whisking and layering
// steps, one temperature/ratio tip, gate cap 500 characters.
//
// Drafting notes: home matcha fails two ways - water straight off the
// boil scalds it bitter, and dumping it over milk gives green milk
// with lumps. So the recipe sifts, whisks a thick paste first at 75C
// (hot enough to bloom, cool enough not to scorch), then layers it
// over milk and ice so the drink looks like the cafe version. Ratio
// 2g matcha to 180g milk keeps it grassy-sweet, not a milkshake.
const recipe = [
  "Iced Matcha Latte (one 350g glass)",
  "Sift 2g ceremonial matcha into a bowl. Add 30g water at 75C and whisk in fast M-shaped strokes for 20 seconds until glossy and foamy, no lumps.",
  "Stir in 8g honey until dissolved.",
  "Fill the glass with 120g ice, pour in 180g cold whole milk, then float the matcha slowly over the back of a spoon for clean layers.",
  "Tip: never use boiling water - 75C keeps the matcha sweet and bright; hotter turns it bitter and dull.",
].join("\n");

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 500) throw new Error(`recipe is ${chars} characters, cap is 500`);
  for (const need of ["2g ceremonial matcha", "30g water at 75C", "180g cold whole milk", "8g honey", "120g ice", "whisk", "spoon", "Tip:"]) {
    if (!text.includes(need)) throw new Error(`recipe lost: ${need}`);
  }
  if (!/^[ -~\n]+$/.test(text)) throw new Error("recipe must be plain ASCII");
  if (text.trim().length === 0) throw new Error("recipe is empty");
  // Ingredient grams (not the 350g glass) add to 2+30+8+120+180 = 340g.
  const grams = [...text.matchAll(/(?:Sift|Add|Stir in|with|in) (\d+)g /g)].map((m) => Number(m[1]));
  if (grams.reduce((a, b) => a + b, 0) !== 340) throw new Error("gram amounts drifted");
}

validate(recipe);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
console.log(`(${[...recipe].length} characters)`);
