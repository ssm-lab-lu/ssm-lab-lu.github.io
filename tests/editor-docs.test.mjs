import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

test("EDITOR.md names the collections a lab member would update", () => {
  const path = resolve(root, "EDITOR.md");
  assert.equal(existsSync(path), true);
  const text = readFileSync(path, "utf8");
  for (const word of ["People", "Publications", "News", "Achievements", "/admin"]) {
    assert.match(text, new RegExp(word));
  }
});

test("the public README directs visitors to lab pages and current projects", () => {
  const readme = readFileSync(resolve(root, "README.md"), "utf8");
  assert.doesNotMatch(readme, /\boption[ -][ab]\b|review draft|\/Users\/|\/home\/ubuntu\//i);
  const links = [...readme.matchAll(/\]\((https:\/\/ssm-lab-lu\.github\.io\/[^)]*)\)/g)];
  const anchors = new Set();
  for (const [, link] of links) {
    const { pathname, hash } = new URL(link);
    const file = resolve(root, "dist", "." + pathname, "index.html");
    assert.ok(existsSync(file), link);
    if (hash) {
      assert.ok(readFileSync(file, "utf8").includes('id="' + hash.slice(1) + '"'), link);
      anchors.add(hash);
    }
  }
  assert.ok(anchors.size >= 4, "link to all four research areas");
});
