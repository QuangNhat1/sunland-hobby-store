import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
const titles = new Set();
for (const file of readdirSync("dist", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
)) {
  const html = readFileSync("dist/" + file, "utf8");
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file);
  assert(!/ onclick=| style=|{{/.test(html), file);
  assert(html.includes('name="description"'));
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title), title);
  titles.add(title);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    assert(
      existsSync("dist" + url + (url.endsWith("/") ? "index.html" : "")),
      file + " " + url,
    );
  }
}
assert(titles.size >= 4);
console.log(titles.size + " HTML pages verified");
