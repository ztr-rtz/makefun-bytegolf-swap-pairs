import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const [file] = readdirSync(input);
const text = readFileSync(`${input}/${file}`, "utf8");
const swapped = text.split("\n").map((line) => line.replace(/(.)(.)/gsu, "$2$1")).join("\n");
writeFileSync(`${output}/${file.replace(".in", ".out")}`, swapped);
