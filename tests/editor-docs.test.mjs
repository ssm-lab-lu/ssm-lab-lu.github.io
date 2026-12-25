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
