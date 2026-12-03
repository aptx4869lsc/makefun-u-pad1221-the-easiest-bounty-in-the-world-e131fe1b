import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const lines: string[] = [];

function add(line: string): void {
  lines.push(line);
}

function readText(file: string): string {
  return fs.readFileSync(file, "utf8").trim();
}

function readLines(file: string): string[] {
  return readText(file)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function readInputLines(): string[] {
  const stat = fs.statSync(inputDir);
  if (stat.isFile()) return readLines(inputDir);
  if (!stat.isDirectory()) return [];
  return fs
    .readdirSync(inputDir)
    .sort()
    .flatMap((name) => readLines(path.join(inputDir, name)));
}

function writeOutput(file: string, content: string): void {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, file), content, "utf8");
}

const inputLines = readInputLines();

// The entry's one line. It is written here, not taken from the input, so the
// output is byte-identical on every run. The line follows the winning pattern:
// a concrete noun, a direct second-person jab, and a reversal at the end.
const entryLine =
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.";

add(entryLine);

writeOutput("result.txt", lines.join("\n") + "\n");
