import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const [inputFile] = readdirSync(inputDirectory);
const text = readFileSync(join(inputDirectory, inputFile), "utf8");

const swappedLines = text.split("\n").map((line) => {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    [characters[index], characters[index + 1]] = [
      characters[index + 1],
      characters[index],
    ];
  }
  return characters.join("");
});

writeFileSync(
  join(outputDirectory, inputFile.replace(/\.in$/, ".out")),
  swappedLines.join("\n"),
);
