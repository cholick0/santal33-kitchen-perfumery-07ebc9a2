import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const lines = [
  "Desert Sandalwood (Santal 33-inspired) - 50 g eau de parfum, 18% concentrate",
  "Top: cardamom oil 0.50 g, violet leaf absolute (10% in alcohol) 0.20 g",
  "Heart: orris butter 0.60 g, papyrus oil 0.10 g",
  "Base: Australian sandalwood oil 3.90 g, Virginia cedarwood 1.20 g, Iso E Super 1.20 g, ambroxan 0.90 g, leather accord 0.40 g",
  "Concentrate 9.00 g + perfumer's alcohol 41.00 g (18:82 dilution).",
  "Mix: On a 0.01 g scale in amber glass, dissolve ambroxan in the alcohol with gentle swirling, then add base, heart and top, heaviest first. Cap and roll 1 minute; do not shake air into it.",
  "Macerate: Rest cool/dark 4 weeks, rolling daily in week 1, then weekly. Cardamom-violet softens into creamy sandalwood, dry cedar, warm leather-ambroxan. Filter only if hazy.",
  "Patch test: Check each supplier's IFRA/allergen limits first. Spray once inside the elbow, wait 24-48 hours, wear only if no redness, itch or burning. Never use undiluted; keep from eyes, broken skin, flames.",
];

writeFileSync(join(outDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
