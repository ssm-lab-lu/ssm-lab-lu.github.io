import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

test("news dates keep the source calendar day", () => {
  const home = readFileSync(resolve(root, "dist/index.html"), "utf8");
  const news = readFileSync(resolve(root, "dist/news/index.html"), "utf8");
  assert.match(home, /2026-07-16/);
  assert.match(news, /2026-07-16/);
  assert.doesNotMatch(home, /2026-09-11/);
  assert.doesNotMatch(news, /Ontario Vice-Presidents of Research visit/);
});
