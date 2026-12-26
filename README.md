# Smart and Sustainable Mining Lab website

Review draft for the Laurentian University Smart and Sustainable Mining research team.

This project is separate from the BEV research repository. The review draft is published at https://ssm-lab-lu.github.io/. A formal lab launch still waits for Prof. Ezzeddin Bakhtavar's review.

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

The review draft is publicly reachable at https://ssm-lab-lu.github.io/. A custom domain waits for the lab and university IT.

The GitHub repository is https://github.com/ssm-lab-lu/ssm-lab-lu.github.io. This draft is kept separate from `bev-research`.

GitHub Pages publishes the review draft at https://ssm-lab-lu.github.io/. The Publish review site workflow builds the static pages and deploys them with GitHub Actions.

AI-assisted code. Content is drawn from public faculty pages, public funding announcements, and the 11 September 2026 team slides.
