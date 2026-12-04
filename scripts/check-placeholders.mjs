// Lists every [[placeholder]] still in the site content, grouped by file.
// Usage: npm run check:content   (exits with code 1 if any remain)
import fs from "node:fs";
import path from "node:path";

const roots = ["src/content", "public/app-ads.txt"];
const files = [];
const walk = (p) => {
  if (!fs.existsSync(p)) return;
  if (fs.statSync(p).isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f)));
  else if (/\.(json|md|txt)$/.test(p)) files.push(p);
};
roots.forEach(walk);

let total = 0;
for (const file of files.sort()) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const hits = [];
  lines.forEach((line, i) => {
    for (const m of line.matchAll(/\[\[(.+?)\]\]/g)) hits.push(`  line ${i + 1}: ${m[1]}`);
  });
  if (hits.length) {
    console.log(`\n${file} (${hits.length})`);
    console.log(hits.join("\n"));
    total += hits.length;
  }
}
console.log(total ? `\n${total} placeholder(s) left to fill in.` : "No placeholders left.");
process.exit(total ? 1 : 0);
