import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../dist");
const page = (path) => readFileSync(resolve(root, "." + path, "index.html"), "utf8");
const routes = ["", "research", "people", "publications", "news", "achievements", "contact"];

test("the original campus site and mining review have separate addresses and skip the lab logo", () => {
  assert.match(page("/"), /class="tile tile-hero"/);
  assert.match(page("/option-b/"), /mine-panorama\.webp/);
  for (const slug of routes) {
    const original = page("/" + slug);
    const review = page("/option-b/" + slug);
    for (const html of [original, review]) {
      assert.doesNotMatch(html, /ssm-logo\.svg/);
      assert.doesNotMatch(html, /ssm-lab-logo\.svg/);
    }
    assert.doesNotMatch(original, /href="\/option-b\//);
    assert.match(review, /name="robots" content="noindex/);
    assert.equal((review.match(/aria-current="page"/g) || []).length, 1);
  }
});

test("research pages list projects without photos beside the text", () => {
  const original = page("/research");
  const review = page("/option-b/research");
  const originalMain = original.match(/<main[\s\S]*?<\/main>/)[0];
  const reviewMain = review.match(/<main[\s\S]*?<\/main>/)[0];
  assert.match(original, /Optimization of Sustainable Open-Stope Mine Planning and Design/);
  assert.doesNotMatch(originalMain, /<img /);
  assert.doesNotMatch(original, /parker-building\.jpg/);
  assert.doesNotMatch(original, /cliff-fielding\.jpg/);
  assert.doesNotMatch(original, /superstack\.jpg/);
  assert.doesNotMatch(reviewMain, /project-art/);
  assert.doesNotMatch(reviewMain, /research-areas\.webp/);
});

test("every internal Option B link stays in its own site and resolves to a page or section", () => {
  for (const slug of routes) {
    const path = "/option-b/" + slug;
    const html = page(path);
    const links = [...html.matchAll(/<a [^>]*?href="([/#][^"]*)"/g)];
    assert.ok(links.length >= routes.length);
    for (const [, href] of links) {
      const [target, hash] = href.split("#");
      if (target) assert.ok(target.startsWith("/option-b/"), path + " links to " + href);
      const destination = page(target || path);
      if (hash) assert.ok(destination.includes('id="' + hash + '"'), path + " links to missing " + href);
    }
  }
});

test("the review keeps publication statuses and Qurban's corrected biography", () => {
  const html = page("/option-b/publications");
  assert.match(html, /Under review/);
  assert.match(html, /Accepted abstract/);
  assert.match(page("/option-b/people"), /He is first author of the 2026 Journal of Cleaner Production paper/);
});
