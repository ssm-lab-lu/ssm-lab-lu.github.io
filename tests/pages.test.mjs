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
  assert.doesNotMatch(html, /Faculty-page papers/);
  assert.doesNotMatch(html, /cited public source/);
  assert.doesNotMatch(html, /Full lists are on/);
  assert.doesNotMatch(html, /faculty-directory/);
});

test("achievements page lists sourced grants and awards", () => {
  const html = readFileSync(resolve(dist, "achievements/index.html"), "utf8");
  assert.match(html, /NSERC Discovery Development Grant/);
  assert.match(html, /IAMGOLD President/);
  assert.match(html, /Dr\. Ezzeddin Bakhtavar/);
  assert.doesNotMatch(html, /CFI support/);
  assert.doesNotMatch(html, /\$119,758/);
});

test("publications page includes newly listed faculty-page papers", () => {
  const html = readFileSync(resolve(dist, "publications/index.html"), "utf8");
  assert.match(html, /Scientific Reports/);
  assert.match(html, /Unmanned Mining Fleet Management/);
  assert.match(html, /Resources Policy 95: 105178/);
  assert.match(html, /Semi-Mobile IPCC/);
  assert.match(html, /2024/);
});

test("people page shows graduate and alumni portraits", () => {
  const html = readFileSync(resolve(dist, "people/index.html"), "utf8");
  assert.match(html, /Athif Shaffy/);
  assert.match(html, /\/images\/solomon-acheampong\.jpg/);
  assert.match(html, /\/images\/qurban-hussain-yar\.svg/);
  assert.match(html, /\/images\/athif-shaffy\.svg/);
  assert.match(html, /Past graduates/);
  assert.match(html, /Md Rashed Azad Chowdhury/);
  assert.doesNotMatch(html, /RASHED CHOWDHURY, PMP®/);
  assert.match(html, /Qurban K Hussain Yar/);
  assert.match(html, /He is first author of the 2026 Journal of Cleaner Production paper/);
  assert.doesNotMatch(html, /She is first author of the 2026 Journal of Cleaner Production paper/);
  assert.match(html, /\/images\/rashed-chowdhury\.svg/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/solomon-acheampong-527742123/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/qkhy/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/athif-shaffy/);
  assert.match(html, /\/images\/linkedin\.svg/);
  assert.match(html, /\/images\/google-scholar\.svg/);
  assert.match(html, /Ezzeddin Bakhtavar, PhD, PEng/);
  assert.match(html, /Dr\. Eugene Ben-Awuah/);
  assert.match(html, /Dr\. Ahlam Maremi/);
  assert.match(html, /aria-label="LinkedIn profile of Ezzeddin Bakhtavar, PhD, PEng"/);
  assert.match(html, /aria-label="Google Scholar profile of Ezzeddin Bakhtavar, PhD, PEng"/);
  assert.match(html, /class="avatar-initials"/);
  assert.match(html, /class="person-bio"/);
  assert.match(html, /laboratory-scale pathway toward mine-site deployment/);
});

test("the campus homepage keeps the selected mosaic and tile order", () => {
  const html = readFileSync(resolve(dist, "index.html"), "utf8");
  const mosaic = html.match(/<section class="home-mosaic"[\s\S]*?<\/section>/)[0];
  const tiles = [...mosaic.matchAll(/<a class="tile[^"]*" href="([^"]+)"[^>]*\/images\/([\w.-]+)/g)];
  assert.deepEqual(tiles.map(([, href, image]) => [href, image]), [
    ["/research", "campus-aerial.webp"],
    ["/research", "nickel-rim.jpg"],
    ["/publications", "cliff-fielding.jpg"],
    ["/people", "bakhtavar.jpg"],
    ["/achievements", "parker-building.jpg"],
    ["/contact", "ramsey-lake.jpg"],
  ]);
});

test("homepage recent papers include full citations", () => {
  const html = readFileSync(resolve(dist, "index.html"), "utf8");
  assert.doesNotMatch(html, /portraits come from LinkedIn/);
  assert.doesNotMatch(html, /supplied his portrait/);
  assert.match(html, /home-mosaic/);
  assert.match(html, /Sudbury and Ramsey Lake/);
  assert.match(html, /Recent papers/);
  assert.match(html, /Acheampong, S\.O\., Bakhtavar, E\., Ben-Awuah, E\./);
  assert.match(html, /Hussain Yar, Q\., Maremi, A\., Bakhtavar, E\./);
  assert.match(html, /https:\/\/doi\.org\/10\.1007\/s42461-026-01640-x/);
  assert.match(html, />DOI</);
  assert.doesNotMatch(html, />https:\/\/doi\.org\/10\.1007\/s42461-026-01640-x</);
});

test("publications page uses a short DOI link instead of the raw URL", () => {
  const html = readFileSync(resolve(dist, "publications/index.html"), "utf8");
  assert.match(html, />DOI</);
  assert.doesNotMatch(html, />https:\/\/doi\.org\/10\.1007\/s42461-026-01640-x</);
});

test("research page lists projects without stock photos beside the text", () => {
  const html = readFileSync(resolve(dist, "research/index.html"), "utf8");
  assert.match(html, /Optimization of Sustainable Open-Stope Mine Planning and Design/);
  assert.match(html, /Real-Time Dilution Monitoring for Sublevel Caving/);
  assert.match(html, /AI Early Warning Prototype for Thermal Runaway/);
  assert.match(html, /Critical Minerals Supply Chain Research Program/);
  assert.doesNotMatch(html, /parker-building\.jpg/);
  assert.doesNotMatch(html, /cliff-fielding\.jpg/);
  assert.doesNotMatch(html, /superstack\.jpg/);
  const main = html.match(/<main[\s\S]*?<\/main>/)[0];
  assert.doesNotMatch(main, /<img /);
});

test("achievements page uses a card grid without stock photos", () => {
  const html = readFileSync(resolve(dist, "achievements/index.html"), "utf8");
  assert.match(html, /achievement-grid/);
  assert.match(html, /achievement-card/);
  assert.match(html, /Dr\. Ezzeddin Bakhtavar/);
  assert.match(html, /NSERC Discovery Development Grant/);
  assert.match(html, /IAMGOLD President/);
  assert.doesNotMatch(html, /\$119,758/);
  assert.doesNotMatch(html, /cliff-fielding\.jpg/);
  assert.doesNotMatch(html, /parker-building\.jpg/);
});

test("public pages have distinct sharing details and no internal design labels", () => {
  const descriptions = new Set();
  for (const slug of ["", "research", "people", "achievements", "publications", "news", "contact"]) {
    const html = readFileSync(resolve(dist, slug, "index.html"), "utf8");
    const url = "https://ssm-lab-lu.github.io/" + (slug ? slug + "/" : "");
    assert.ok(html.includes('<link rel="canonical" href="' + url + '"'), url);
    assert.ok(html.includes('property="og:url" content="' + url + '"'), url);
    assert.ok(html.includes('property="og:title" content="'), url);
    assert.ok(html.includes('property="og:image" content="https://ssm-lab-lu.github.io/images/campus-aerial.jpg"'), url);
    const description = html.match(/property="og:description" content="([^"]+)"/)?.[1];
    assert.ok(description && !descriptions.has(description), url);
    descriptions.add(description);
    assert.ok(!/\boption[ -][ab]\b|review draft|the 11 September 2026 slides/i.test(html), url);
  }
});
