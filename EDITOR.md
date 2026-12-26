# Lab editor guide

This site can be updated without editing layout code.

Public launch waits for Prof. Ezzeddin Bakhtavar's review of names, photos, project wording, and publication status.

## Open the editor

1. Start the site locally with `npm run dev`.
2. In another terminal, run `npx decap-server` if you are editing on your own machine.
3. Open `http://localhost:4321/admin/`.

For local editing, Decap uses the local backend. After the GitHub repository is connected, lab members sign in at `/admin/` with GitHub. Saving writes Markdown or JSON into the matching content file and a rebuild publishes the update.

## Add a person

1. Open **People**.
2. Choose **New People**.
3. Fill in name, role, group (`leads`, `researchers`, or `alumni`), order, and bio.
4. Add a photo only when a public photograph names the person, or the person agrees.
5. Save.

## Add a paper

1. Open **Publications**.
2. Choose **New Publications**.
3. Enter the citation, year, venue, and DOI if one exists.
4. Set status to `published`, `under-review`, or `accepted-abstract`. Do not upgrade a source status.
5. Save.

## Add a news item

1. Open **News**.
2. Choose **New News**.
3. Enter the title, date, summary, public source URL, and source label.
4. Save.

## Add an achievement

1. Open **Achievements**.
2. Choose **New Achievements**.
3. Enter the title, kind, source URL, and source label.
4. Add a year only when the source gives one.
5. Save.

## Other collections

- **Projects:** title, lead, problem, goal, status, and optional image.
- **Site settings:** homepage introduction, contact block, and footer.

## Review rules

- Keep publication status exactly as the source states it.
- Do not upload private student photos until the person agrees. Public named photographs may be used with a credit.
- Do not add unpublished experimental numbers or paper drafts.
- BEV project wording stays at the laboratory-scale prototype described on the 11 September 2026 slides.
- Slide photos, diagrams, and videos stay unpublished until reuse rights are confirmed.

## Comparing the designs

The campus site is at [the main address](https://ssm-lab-lu.github.io/). The [mining design](https://ssm-lab-lu.github.io/option-b/) is a public review copy with its own navigation. Its pages request that search engines skip indexing them. Both versions build together.

People, publications, news, achievements and contact information come from the same collections. The alternative project descriptions and artwork choices live in `src/option-b/projects/`. The preview's introductory text lives in `src/pages/option-b/index.astro`.

Both headers use `src/components/HeaderLogos.astro` to pair the [university’s bilingual logo](https://laurentienne.ca/themes/laurentian/logo.svg) with the transparent gear-and-leaf SSML logo in `src/assets/ssml.png`. The lab logo links to each design’s own homepage.

The second slide on the mining homepage uses an underground fieldwork photo from [Laurentian’s Mining Engineering program](https://laurentienne.ca/etudes/programme/genie-minier).

The campus Research page and the mining homepage share the illustrated cards in `src/components/ResearchAreas.astro`. Match project filenames in `src/content/projects/` and `src/option-b/projects/` so each card can link to its own design’s project details.

The campus photos come from Laurentian’s [summer and fall aerials](https://laurentienne.ca/), [campus map](https://laurentienne.ca/a-propos/plan-du-campus), [open house](https://laurentienne.ca/etudes/explore/portes-ouvertes), [library and services](https://laurentienne.ca/services) and [Jim Fielding Innovation Space](https://laurentienne.ca/recherche/espace-innovation-fielding) pages. The local WebP files in `public/images/` retain the university’s original resolution.
