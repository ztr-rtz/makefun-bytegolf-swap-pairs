import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const [file] = readdirSync(input);
const text = readFileSync(input + "/" + file, "utf8");
const swapped = text
  .split("\n")
  .map((line) => line.replace(/([\s\S])([\s\S])/gu, "$2$1"))
  .join("\n");
writeFileSync(output + "/" + file.replace(".in", ".out"), swapped);
