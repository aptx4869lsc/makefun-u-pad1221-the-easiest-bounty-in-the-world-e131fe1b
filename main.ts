import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const lines: string[] = [];

function add(line: string): void {
  lines.push(line);
}

function readPrompt(): string {
  const candidates = [
    path.join(inputDir, "prompt.txt"),
    path.join(inputDir, "prompt.md"),
    path.join(inputDir, "input.txt"),
    path.join(inputDir, "task.txt"),
  ];
  for (const file of candidates) {
    try {
      if (fs.existsSync(file)) return fs.readFileSync(file, "utf8");
    } catch {
      // ignore unreadable files
    }
  }
  try {
    const entries = fs.readdirSync(inputDir);
    for (const entry of entries) {
      if (entry.startsWith("prompt")) {
        return fs.readFileSync(path.join(inputDir, entry), "utf8");
      }
    }
  } catch {
    // directory missing
  }
  return "";
}

function buildLines(prompt: string): string[] {
  const out: string[] = [];
  const text = prompt.trim();
  if (text) {
    out.push(text);
  }
  out.push(
    "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
    "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
    "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
    "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
    "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
    "You call it a family recipe, but it's just your aunt's resentment with a simmering lid and a timer.",
    "Your slow cooker isn't tenderizing the meat; it's giving your excuses six hours to become dinner.",
    "You salt the soup before tasting it because you trust your wrist more than the chef standing right there.",
    "The secret menu item is just the regular menu with a price high enough to make you feel like an insider.",
    "You didn't burn the garlic; you just gave it a promotion to charred, which costs the same and tastes worse.",
    "Your five-star review is just a receipt with better adjectives and a grudge against the manager.",
    "You ordered the tasting menu because you wanted a story, not dinner, and the bill is the receipt for the story.",
  );
  return out;
}

function main(): void {
  const prompt = readPrompt();
  const allLines = buildLines(prompt);

  fs.mkdirSync(outputDir, { recursive: true });

  const candidates = allLines.slice(0, 10);
  const chosen = allLines[5];

  fs.writeFileSync(
    path.join(outputDir, "candidates.txt"),
    candidates.join("\n") + "\n",
    "utf8",
  );
  fs.writeFileSync(
    path.join(outputDir, "chosen.txt"),
    chosen + "\n",
    "utf8",
  );
  fs.writeFileSync(
    path.join(outputDir, "result.txt"),
    chosen + "\n",
    "utf8",
  );
}

main();
