import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");

test("production build contains the required public routes", () => {
  assert.equal(existsSync(dist), true, "run npm run build before this test");
  for (const route of [
    "index.html",
    "research/index.html",
    "people/index.html",
    "achievements/index.html",
    "publications/index.html",
    "news/index.html",
    "contact/index.html",
    "admin/index.html",
  ]) {
    assert.equal(existsSync(resolve(dist, route)), true, `missing ${route}`);
  }
});

test("publications page labels under-review items", () => {
  const html = readFileSync(resolve(dist, "publications/index.html"), "utf8");
  assert.match(html, /Under review/i);
});

test("achievements page lists sourced grants and awards", () => {
  const html = readFileSync(resolve(dist, "achievements/index.html"), "utf8");
  assert.match(html, /NSERC Discovery Development Grant/);
  assert.match(html, /IAMGOLD President/);
  assert.match(html, /\$119,758/);
});

test("publications page includes newly listed faculty-page papers", () => {
  const html = readFileSync(resolve(dist, "publications/index.html"), "utf8");
  assert.match(html, /Scientific Reports/);
  assert.match(html, /Unmanned Mining Fleet Management/);
});

test("people page uses initials when a student photo is absent", () => {
  const html = readFileSync(resolve(dist, "people/index.html"), "utf8");
  assert.match(html, /Athif Shaffy/);
  assert.match(html, /class="avatar-initials"/);
});
