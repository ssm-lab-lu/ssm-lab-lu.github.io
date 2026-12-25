import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

test("Astro content config defines the required collections", () => {
  const configPath = resolve(root, "src/content.config.ts");
  assert.equal(existsSync(configPath), true, "src/content.config.ts must exist");
  const config = readFileSync(configPath, "utf8");
  for (const name of ["people", "projects", "publications", "news", "achievements", "site"]) {
    assert.match(config, new RegExp(name), `missing collection ${name}`);
  }
});
