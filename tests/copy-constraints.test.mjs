import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, join } from "node:path";

const root = resolve(import.meta.dirname, "..");

function walk(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) entries.push(...walk(path));
    else entries.push(path);
  }
  return entries;
}

test("site copy does not claim demonstrated BEV thermal-runaway warning performance", () => {
  const files = walk(resolve(root, "src")).filter((path) =>
    /\.(md|json|astro|ts)$/.test(path),
  );
  const text = files.map((path) => readFileSync(path, "utf8")).join("\n").toLowerCase();
  const forbidden = [
    "validated thermal-runaway",
    "demonstrated thermal-runaway warning",
    "pack-level validation",
    "thermal runaway warning performance",
  ];
  for (const phrase of forbidden) {
    assert.equal(text.includes(phrase), false, `forbidden phrase present: ${phrase}`);
  }
  assert.match(text, /laboratory-scale pathway/);
});

test("public site copy does not use em dashes", () => {
  const files = walk(resolve(root, "src")).filter((path) =>
    /\.(md|json|astro|ts|css)$/.test(path),
  );
  const text = files.map((path) => readFileSync(path, "utf8")).join("\n");
  assert.equal(text.includes("—"), false, "em dash found in site source");
});

test("the campus header and browser icon use SSML", () => {
  const home = readFileSync(resolve(root, "dist/index.html"), "utf8");
  assert.match(home, /<strong>SSML - Smart and Sustainable Mining Lab<\/strong>/);
  assert.match(readFileSync(resolve(root, "dist/favicon.svg"), "utf8"), />SSML<\/text>/);
});

test("public site copy does not explain where facts were sourced", () => {
  const files = walk(resolve(root, "src")).filter((path) =>
    /\.(md|json|astro)$/.test(path),
  );
  const text = files.map((path) => readFileSync(path, "utf8")).join("\n");
  const forbidden = [
    "Faculty-page papers",
    "cited public source",
    "Full lists are on",
    "faculty profile gives",
    "faculty page lists",
    "faculty page now lists",
    "portraits come from LinkedIn",
  ];
  for (const phrase of forbidden) {
    assert.equal(text.includes(phrase), false, `source-note phrase present: ${phrase}`);
  }
});

test("public site copy does not use middle-dot separators", () => {
  const files = walk(resolve(root, "src")).filter((path) =>
    /\.(md|json|astro|ts|css)$/.test(path),
  );
  const text = files.map((path) => readFileSync(path, "utf8")).join("\n");
  assert.equal(text.includes("·"), false, "middle-dot separator found in site source");
});
