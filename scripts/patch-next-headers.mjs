import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "node_modules", "next", "dist");

const replacements = [
  [
    "headers.hasOwnProperty(_constants.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
    "Object.hasOwn(headers, _constants.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
  ],
  [
    "headers.hasOwnProperty(PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
    "Object.hasOwn(headers, PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
  ],
  [
    "rawHeaders.hasOwnProperty(_lib_constants__rspack_import_1.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
    "Object.hasOwn(rawHeaders, _lib_constants__rspack_import_1.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
  ],
  [
    "rawHeaders.hasOwnProperty(PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
    "Object.hasOwn(rawHeaders, PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
  ],
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith(".js")) files.push(full);
  }
  return files;
}

let filesChanged = 0;
let replacementsApplied = 0;

for (const file of walk(root)) {
  const source = fs.readFileSync(file, "utf8");
  let next = source;
  for (const [from, to] of replacements) {
    if (!next.includes(from)) continue;
    const count = next.split(from).length - 1;
    next = next.replaceAll(from, to);
    replacementsApplied += count;
  }
  if (next !== source) {
    fs.writeFileSync(file, next);
    filesChanged += 1;
  }
}

console.log(
  `patched ${replacementsApplied} call(s) in ${filesChanged} Next.js file(s)`,
);
