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
