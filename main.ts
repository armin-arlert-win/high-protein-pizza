// High-Protein Pizza pitch generator.
// Writes the final one-kilo, 133 g-protein pizza pitch to entry.txt.
// Deterministic: no randomness, no dates, no environment-dependent output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 133g of protein, and not a shred of diet food. " +
  "The base is 250g almond flour and three eggs, baked crisp and nutty. " +
  "On it: 150g lemon-dill cream cheese, 200g smoked salmon, 100g crumbled feta, " +
  "capers and red onion. " +
  "The math, in the open: crust 70g, salmon 40g, feta 14g, cream cheese 9g — " +
  "133g, real numbers, no powder, no apology. " +
  "Ten minutes in a home oven at 220C, then top and slice. " +
  "It eats like brunch at a good café and fuels like a gym bag. " +
  "Shop-bought, one tray, tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
