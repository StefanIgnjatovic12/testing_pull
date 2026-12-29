// Fails when a file in src/ is longer than MAX_LINES, so each module stays small.
import { readdirSync, readFileSync } from "node:fs";

const MAX_LINES = 25;
const src = new URL("../src/", import.meta.url);

let failed = false;
for (const name of readdirSync(src, { recursive: true }).filter((file) => file.endsWith(".js"))) {
  const lines = readFileSync(new URL(name.replaceAll("\\", "/"), src), "utf8").trimEnd().split("\n").length;
  if (lines <= MAX_LINES) continue;
  failed = true;
  console.error(`src/${name} has ${lines} lines; the limit is ${MAX_LINES}. Move a function into its own file.`);
}
if (failed) process.exit(1);
console.log(`every file in src/ has at most ${MAX_LINES} lines`);
