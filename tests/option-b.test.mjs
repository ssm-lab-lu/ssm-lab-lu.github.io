import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../dist");
const page = (path) => readFileSync(resolve(root, "." + path, "index.html"), "utf8");
const routes = ["", "research", "people", "publications", "news", "achievements", "contact"];

test("each design pairs Laurentian's bilingual logo with the same SSML logo linked to its own home page", () => {
  const logo = readFileSync(resolve(root, "../src/assets/laurentian-university.svg"), "utf8").trim();
  const images = new Set();
  assert.match(page("/"), /class="tile tile-hero"/);
  assert.match(page("/option-b/"), /mine-panorama\.webp/);
  for (const slug of routes) {
    const original = page("/" + slug);
    const review = page("/option-b/" + slug);
    for (const [html, home] of [[original, "/"], [review, "/option-b/"]]) {
      const header = html.match(/<header class="site-header"[\s\S]*?<\/header>/)[0];
      assert.match(header, /href="https:\/\/laurentian\.ca\/"[^>]*aria-label="Laurentian University \/ Université Laurentienne"/);
      assert.ok(header.includes(logo), "Missing Laurentian SVG on " + slug);
      assert.match(header, /title="SSML - Smart and Sustainable Mining Lab"/);
      assert.doesNotMatch(html, /\bSSM\b/);
      assert.ok(header.indexOf(logo) < header.indexOf('class="lab-logo"'));
      const lab = header.match(/<a class="lab-logo" href="([^"]+)"[^>]*>\s*<img [^>]*src="(\/_astro\/ssml\.[^"]+\.webp)"[^>]*alt="SSML [^"]*Mining Laboratory"/);
      assert.ok(lab, "Missing lab logo on " + home + slug);
      assert.equal(lab[1], home);
      images.add(lab[2]);
      assert.doesNotMatch(header, />SSM Lab<\/a>|ssm-logo\.svg/);
    }
    assert.doesNotMatch(original, /href="\/option-b\//);
    assert.match(review, /name="robots" content="noindex/);
    assert.equal((review.match(/aria-current="page"/g) || []).length, 1);
  }
  assert.equal(images.size, 1);
});

test("the mining gallery shows Laurentian underground fieldwork between the mine and campus views", () => {
  const scenes = page("/option-b/").match(/<div class="scenes">([\s\S]*?)<\/div>/)[1];
  const sources = [...scenes.matchAll(/src="\/images\/([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(sources, ["mine-panorama.webp", "laurentian-mining.webp", "campus-aerial.webp"]);
});

test("both home and news feeds retain the grant without the faculty appointment", () => {
  for (const route of ["/", "/news", "/option-b/", "/option-b/news"]) {
    assert.match(page(route), /NSERC Discovery Development Grant/);
    assert.doesNotMatch(page(route), /faculty-join-2025|Bakhtavar joins Laurentian University|2025-03-06/);
  }
});

test("the BEV safety card links to the matching underground mining project", () => {
  const card = page("/option-b/").match(/<a [^>]*href="\/option-b\/research\/#bev-thermal-prototype"[\s\S]*?<\/a>/)[0];
  assert.match(card, /<h3>BEV safety/);
  assert.match(card, /battery electric vehicles used in underground mines/);
  const research = page("/option-b/research");
  assert.match(research, /href="#bev-thermal-prototype">BEV safety<\/a>/);
  assert.match(research, /<h2>Early warning of thermal runaway in underground mining BEVs<\/h2>/);
});

test("campus research cards show the four illustrations and jump to local projects", () => {
  const html = page("/research");
  const cards = [...html.matchAll(/<a class="area" href="#([^"]+)">([\s\S]*?)<\/a>/g)];
  assert.equal(cards.length, 4);
  assert.ok(html.includes('href="#projects"') && html.includes('id="projects"'));
  const artwork = ["planning", "sensing", "battery", "supply"];
  for (const [i, [, id, body]] of cards.entries()) {
    assert.ok(body.includes(`class="illustration ${artwork[i]}"`));
    assert.ok(html.includes(`<article class="project-feature" id="${id}"`));
    assert.ok(page("/option-b/").includes(`href="/option-b/research/#${id}"`));
  }
  assert.match(cards[2][2], /BEV safety/);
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

test("degree titles use the mixed-case role style on both People pages", () => {
  for (const path of ["/people", "/option-b/people"]) {
    const html = page(path);
    assert.match(html, /<h2>Past graduates<\/h2>/);
    assert.doesNotMatch(html, /past students/i);
    assert.match(html, /<p class="person-role">MASc Researcher<\/p>/);
    assert.match(html, /<p class="person-role">PhD Researcher<\/p>/);
  }
});

test("the review keeps publication statuses and Qurban's corrected biography", () => {
  const html = page("/option-b/publications");
  assert.match(html, /Under review/);
  assert.match(html, /Accepted abstract/);
  assert.match(page("/option-b/people"), /He is first author of the 2026 Journal of Cleaner Production paper/);
});
