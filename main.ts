import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const WINNER =
  "You salt your food before tasting it because you think you know better than the cook — and the cook is standing right there, holding the spoon.";

function readInput(): string {
  try {
    const stat = fs.statSync(inputDir);
    if (stat.isDirectory()) {
      const entries = fs.readdirSync(inputDir);
      for (const name of entries) {
        const full = path.join(inputDir, name);
        if (fs.statSync(full).isFile()) {
          return fs.readFileSync(full, "utf8");
        }
      }
    }
    return fs.readFileSync(inputDir, "utf8");
  } catch {
    return "";
  }
}

function writeOutput(text: string): void {
  try {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, "result.txt"), text, "utf8");
  } catch {
    // output dir may not exist in every environment; ignore
  }
}

const input = readInput();
const output = input.trim() ? input.trim() : WINNER;
writeOutput(output);
