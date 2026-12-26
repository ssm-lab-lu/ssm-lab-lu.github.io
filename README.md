# Smart and Sustainable Mining Lab website

Review draft for the Laurentian University Smart and Sustainable Mining research team.

This project is separate from the BEV research repository. Public launch waits for Prof. Ezzeddin Bakhtavar's review.

The intended project folder is `/Users/athifshaffy/Documents/ssm-lab-website`. This build was prepared at `/home/ubuntu/ssm-lab-website`.

## Local use

```bash
npm install
npm run dev
```

Then open `http://localhost:4321`. The editor is at `http://localhost:4321/admin/`.

## Checks

```bash
npm run build
npm test
```

Checked on 25 December 2026: `npm test` covers schema, routes, CMS, dates, achievements, portraits, homepage citations, em dashes, and BEV copy constraints.

## Editing

See [EDITOR.md](EDITOR.md). Claims and sources are listed in [CLAIMS.md](CLAIMS.md).

## Hosting

The first shareable artifact is a review URL plus the claims checklist. A custom domain or `laurentian.ca` path waits for the lab and university IT.

A temporary review URL was opened for this draft. It is not a public launch.

The GitHub repository is https://github.com/athifashaffy/ssm-lab-website. This draft is kept separate from `bev-research`.

GitHub Pages, once enabled for this repository, publishes to https://athifashaffy.github.io/ssm-lab-website/. The Pages build uses `GITHUB_PAGES=true` so links and images stay under that path.

To turn Pages on: open https://github.com/athifashaffy/ssm-lab-website/settings/pages, set Source to GitHub Actions, then re-run the Publish review site workflow. A built copy of the site is also on the `gh-pages` branch.

AI-assisted code. Content is drawn from public faculty pages, public funding announcements, and the 11 September 2026 team slides.
