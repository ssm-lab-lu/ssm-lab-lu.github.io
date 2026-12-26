# SSML website implementation plan

**Initial plan · 25 December 2026**

This plan accompanies the [design brief](../specs/2026-12-25-ssm-lab-website-design.md). See the [editor guide](../../../EDITOR.md) for current editing and publishing instructions.

## 1. Set up the site and editor

Use Astro and TypeScript to build static pages from Markdown and JSON. Keep the website in its own repository so the lab can publish updates independently of the BEV research code.

- Define the [content schemas](../../../src/content.config.ts) and map them to [Decap CMS collections](../../../public/admin/config.yml).
- Check that the editor loads at `/admin/` and that its fields match the content files.
- Verify the configuration with the [CMS tests](../../../tests/cms-config.test.mjs) and [schema tests](../../../tests/content-schema.test.mjs).

## 2. Prepare the research content

Create profiles, project summaries, publications, news and contact information from faculty pages, funding notices and the team presentation. Record the evidence in the [source register](../../../CLAIMS.md).

- Check names, affiliations, roles and publication status against the source.
- Describe the BEV early warning system as a laboratory-scale prototype. Keep unpublished results and unapproved presentation media out of the site.
- Run the [source checks](../../../tests/claims.test.mjs) and [copy checks](../../../tests/copy-constraints.test.mjs).

## 3. Build and test the pages

Develop the [page templates](../../../src/pages/) and shared navigation using Laurentian blue, gold and white. Include email links for graduate and industry inquiries.

- Check the [built pages](../../../tests/pages.test.mjs) and inspect navigation at desktop and phone widths.
- Confirm that missing portraits display initials, DOI links open the correct papers and manuscripts under review carry the appropriate label.

## 4. Prepare for faculty review

Provide a working preview, the [editor guide](../../../EDITOR.md) and the source register. Check that editors can find the correct collection for a person, publication or news item. Ask Prof. Ezzeddin Bakhtavar to review names, images, project descriptions and publication status before a public announcement.
