import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

test("required lab members are present", () => {
  const dir = resolve(root, "src/content/people");
  assert.equal(existsSync(dir), true);
  const files = readdirSync(dir).filter((name) => name.endsWith(".md"));
  const text = files.map((name) => readFileSync(resolve(dir, name), "utf8")).join("\n");
  for (const name of [
    "Ezzeddin Bakhtavar",
    "Eugene Ben-Awuah",
    "Ahlam Maremi",
    "Solomon Acheampong",
    "Qurban Hussain Yar",
    "Athif Shaffy",
    "Md Rashed Azad Chowdhury",
  ]) {
    assert.match(text, new RegExp(name), `missing person ${name}`);
  }
});

test("claims checklist records sources for core facts", () => {
  const claimsPath = resolve(root, "content/sources/claims.json");
  assert.equal(existsSync(claimsPath), true);
  const claims = JSON.parse(readFileSync(claimsPath, "utf8"));
  assert.ok(Array.isArray(claims.claims));
  assert.ok(claims.claims.length >= 10);
  for (const claim of claims.claims) {
    assert.ok(claim.id);
    assert.ok(claim.statement);
    assert.ok(claim.source);
    assert.ok(["matched", "unverified"].includes(claim.status));
  }
});

test("under-review publications are labelled under-review", () => {
  const dir = resolve(root, "src/content/publications");
  const files = readdirSync(dir).filter((name) => name.endsWith(".md"));
  const underReview = files.filter((name) =>
    readFileSync(resolve(dir, name), "utf8").includes("status: under-review"),
  );
  assert.ok(underReview.length >= 1, "expected at least one under-review publication");
});
