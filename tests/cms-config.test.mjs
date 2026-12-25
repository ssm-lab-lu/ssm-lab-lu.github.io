import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

test("Decap CMS config lists the required collections", () => {
  const configPath = resolve(root, "public/admin/config.yml");
  assert.equal(existsSync(configPath), true, "public/admin/config.yml must exist");
  const config = readFileSync(configPath, "utf8");
  for (const name of ["people", "projects", "publications", "news", "achievements", "site"]) {
    assert.match(config, new RegExp(`name:\\s*${name}`), `missing collection ${name}`);
  }
});

test("Decap CMS admin shell exists", () => {
  const adminPath = resolve(root, "public/admin/index.html");
  assert.equal(existsSync(adminPath), true, "public/admin/index.html must exist");
  const html = readFileSync(adminPath, "utf8");
  assert.match(html, /decap-cms/);
});
