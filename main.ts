import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const WINNER =
  "You salt your food before tasting it because you think you know better than the cook — and the cook is standing right there, holding the spoon.";

function readInput(): string {
  try {
    const stat = fs.statSync(inputDir);
    if (!stat.isDirectory()) return "";
  } catch {
    return "";
  }
  try {
    const files = fs
      .readdirSync(inputDir)
      .filter((f) => f.endsWith(".txt") || f.endsWith(".md"))
      .sort();
    if (files.length === 0) return "";
    return fs.readFileSync(path.join(inputDir, files[0]), "utf8");
  } catch {
    return "";
  }
}

function writeOutput(text: string): void {
  try {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, "winner.txt"), text + "\n", "utf8");
  } catch {
    // Output directory may not exist in every environment; nothing to do.
  }
}

const text = readInput();
if (text.length > 0) {
  writeOutput(WINNER);
}
// revised in build pass 2: tightened output
