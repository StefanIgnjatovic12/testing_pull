// Fails when a file in src/ does not open with a line comment saying what the module is for.
import { readdirSync, readFileSync } from "node:fs";

const src = new URL("../src/", import.meta.url);

let failed = false;
for (const name of readdirSync(src, { recursive: true }).filter((file) => file.endsWith(".js"))) {
  if (/^\/\/ \S/.test(readFileSync(new URL(name.replaceAll("\\", "/"), src), "utf8"))) continue;
  failed = true;
  console.error(`src/${name} does not start with a line comment. Open it with "// " and what the module is for.`);
}
if (failed) process.exit(1);
console.log("every file in src/ opens with a line comment");
