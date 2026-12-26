# SSML website editor guide

The [SSML website](https://ssm-lab-lu.github.io/) uses Astro to build static pages from Markdown and JSON. Lab members can edit the files directly or use Decap CMS.

## Run locally

Use Node.js 22.23.4 or later and npm 9.6.5 or later. Run these commands from the repository root to install dependencies and start Astro.

```bash
npm ci
npm run dev
```

Open the [local website](http://localhost:4321/). The terminal shows the active address if port 4321 is in use.

## Edit locally

1. Leave the Astro development server running.
2. From the repository root in a second terminal, run `npx decap-server`.
3. Open the [local Decap CMS editor](http://localhost:4321/admin/). Choose a collection, open an entry or create one, and save your changes.
4. Check the updated page on your local website before publishing.

Local saves update files on your computer. For field definitions, see the [editor configuration](public/admin/config.yml) and [Astro content schemas](src/content.config.ts).

## Choose a collection

| Collection | What to enter |
| --- | --- |
| [People](src/content/people/) | Name, role, group, display order and biography. Use `leads` for research leads, `researchers` for current researchers and `alumni` for past graduates. Add a portrait and profile links when available. |
| [Publications](src/content/publications/) | Title, citation in author order, year, venue, status and display order. Use the full DOI link when available. |
| [News](src/content/news/) | Title, announcement date, source URL, source label and a short summary. Use the date from the announcement. |
| [Achievements](src/content/achievements/) | Title, category, source URL, source label, display order and summary. Choose `grant`, `award`, `recognition` or `publication`. Leave the year blank if the source omits it. |
| [Projects](src/content/projects/) | Title, lead, theme, status, display order, problem, goal, output and description. See [research cards](#update-a-research-project) for the associated illustration and summary. |
| [Site settings](src/content/site/home.json) | Lab name, short name (`SSML`), homepage copy and contact details. |

### Update a publication

Match the status to the latest evidence. The homepage features only `published` papers, ordered by year and then by display order.

| Status | When to use it |
| --- | --- |
| `under-review` | The manuscript is under review. |
| `accepted-abstract` | The conference has accepted the abstract. |
| `accepted` | The publisher has accepted the paper for publication. |
| `published` | The work has appeared in the publication venue. |

### Update a research project

1. Edit the [project description](src/content/projects/) in Decap or Markdown. Keep the filename stable because it determines the link to the project.
2. Update the matching [research card file](src/option-b/projects/) in Markdown. Use the same filename in both directories. Keep the title, lead, status and research details consistent.
3. Check the card’s `theme`, `summary` and `illustration` or `image`. The [research page](https://ssm-lab-lu.github.io/research/) features up to four matching cards by display order.
4. Follow the card to its project. If the file has a `person` field, use the researcher’s profile filename without `.md`.

For example, the [BEV project](src/content/projects/bev-thermal-prototype.md) and its [research card](src/option-b/projects/bev-thermal-prototype.md) describe a laboratory-scale prototype. Keep proposed warning capabilities distinct from demonstrated performance.

## Check sources and images

- Record new evidence or corrections in the [source register](CLAIMS.md) and its [JSON file](content/sources/claims.json). Keep unpublished experimental results and manuscript drafts out of the public repository.
- Confirm the identity and permission to use a portrait. Give credit where required. Store the file under `public/images/` and enter a path such as `/images/solomon-acheampong.jpg` in the photo field.
- Confirm reuse rights before publishing images, diagrams or video from team presentations.

## Publish and verify

1. Review the changed files with `git status` and `git diff`. Include new image files in the commit.
2. Run `npm test` to build the site and check content, routes, layouts and editor settings. To build without running tests, use `npm run build`.
3. Run `npm run preview` to serve the latest build. Check links, image crops and publication labels at desktop and phone widths.
4. Every push to `main` starts the [GitHub Pages workflow](.github/workflows/pages.yml). After tests pass, GitHub Actions publishes `dist/`. Check the [deployment status](https://github.com/ssm-lab-lu/ssm-lab-lu.github.io/actions/workflows/pages.yml) and verify the updated pages on the site.

## Image credits and locations

The header pairs the [Laurentian University logo](https://laurentienne.ca/themes/laurentian/logo.svg) with the [SSML logo](src/assets/ssml.png) through [HeaderLogos.astro](src/components/HeaderLogos.astro). The SSML logo links to the homepage.

The [mining gallery](src/option-b/MineGallery.astro) includes underground fieldwork from Laurentian’s [Mining Engineering program](https://laurentienne.ca/etudes/programme/genie-minier). Campus photographs in [public/images](public/images/) come from Laurentian’s [aerial views](https://laurentienne.ca/), [campus map](https://laurentienne.ca/a-propos/plan-du-campus), [open house](https://laurentienne.ca/etudes/explore/portes-ouvertes), [library and services](https://laurentienne.ca/services) and [Jim Fielding Innovation Space](https://laurentienne.ca/recherche/espace-innovation-fielding) pages.
