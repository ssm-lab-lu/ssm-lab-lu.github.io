# Smart and Sustainable Mining Lab Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reviewable Smart and Sustainable Mining Lab website with sourced content and a lab-member editor.

**Architecture:** Astro static site reading Markdown/JSON content collections. Decap CMS at `/admin` edits those collections. Tests validate schemas, required routes, CMS mapping, and copy constraints.

**Tech Stack:** Astro, TypeScript, Decap CMS, Node test runner, static hosting.

**Spec:** `docs/superpowers/specs/2026-12-25-ssm-lab-website-design.md`

## Global Constraints

- Project root is `/Users/athifshaffy/Documents/ssm-lab-website`. Do not add site files to `bev-research`.
- English first.
- Laurentian affiliation colours: `#06477C`, `#FFBE32`, `#FFFFFF`.
- Slide photos, diagrams, and videos stay unpublished until reuse rights are confirmed.
- BEV wording stays at prototype / laboratory-scale pathway.
- Publication status follows the source.
- Contact uses email links, not a form backend.
- Do not commit unless the user asks.

## Review Focus

- An under-review paper must display as under review, never as published.
- A BEV project page must not claim demonstrated thermal-runaway warning performance.
- A missing student photo must render an initials avatar rather than a broken image.
- `/admin` must load the Decap CMS shell.
- A lab member following `EDITOR.md` must be able to identify the collection for a new person, paper, or news item.

---

### Task 1: Scaffold Astro, collections, and CMS

**Files:**
- Create: `package.json`, `astro.config.mjs`, `src/content.config.ts`, `public/admin/index.html`, `public/admin/config.yml`
- Test: `tests/cms-config.test.mjs`, `tests/content-schema.test.mjs`

- [ ] Write failing tests for CMS collections and content schemas
- [ ] Scaffold Astro and Decap CMS
- [ ] Run tests until they pass

### Task 2: Source content and claims checklist

**Files:**
- Create: `src/content/people/*.md`, `src/content/projects/*.md`, `src/content/publications/*.md`, `src/content/news/*.md`, `src/content/site/home.json`, `content/sources/claims.json`
- Test: `tests/claims.test.mjs`, `tests/copy-constraints.test.mjs`

- [ ] Write failing tests for required people, project status labels, and BEV copy constraints
- [ ] Add sourced content
- [ ] Run tests until they pass

### Task 3: Public pages

**Files:**
- Create: `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/research.astro`, `src/pages/people.astro`, `src/pages/publications.astro`, `src/pages/news.astro`, `src/pages/contact.astro`, `src/styles/global.css`
- Test: `tests/pages.test.mjs`

- [ ] Write failing tests that required routes exist in the production build
- [ ] Implement layout and pages
- [ ] Run `npm test` and `npm run build`

### Task 4: Preview, editor handoff, review hold

**Files:**
- Create: `EDITOR.md`, `README.md`, `CLAIMS.md`
- Test: `tests/editor-docs.test.mjs`

- [ ] Write failing test that `EDITOR.md` names the people, publications, and news collections
- [ ] Write editor instructions and claims checklist
- [ ] Build, serve locally, check desktop and mobile, deploy a review URL if credentials allow
