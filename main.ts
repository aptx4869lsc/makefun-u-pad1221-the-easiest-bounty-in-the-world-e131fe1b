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
  let best = "";
  let bestLen = 0;
  for (const entry of fs.readdirSync(inputDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const full = path.join(inputDir, entry.name);
    let text = "";
    try {
      text = fs.readFileSync(full, "utf8");
    } catch {
      continue;
    }
    if (text.length > bestLen) {
      bestLen = text.length;
      best = text;
    }
  }
  return best;
}

function main(): void {
  const input = readInput();
  const lines = [WINNER];
  if (input.trim().length > 0) {
    lines.push(input.trim());
  }
  const out = lines.join("\n") + "\n";
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "winner.txt"), out, "utf8");
}

main();
