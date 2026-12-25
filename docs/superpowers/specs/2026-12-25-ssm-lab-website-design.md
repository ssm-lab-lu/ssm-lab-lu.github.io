# Smart and Sustainable Mining Lab website — design

Date: 25 December 2026  
Status: approved for implementation  
Project root: `/Users/athifshaffy/Documents/ssm-lab-website`  
Build location on this agent: `/home/ubuntu/ssm-lab-website`

## Intent

Prof. Ezzeddin Bakhtavar agreed to a public lab website for the Smart and Sustainable Mining research team at Laurentian University. The site supports outreach to Sandvik, MacLean, and Cambrian R&D, and gives prospective students a clear picture of the group.

The first version uses publicly available information plus the 11 September 2026 Ontario Vice-Presidents of Research visit deck. Lab members must be able to update people, research, publications, and news after setup.

This project stays outside the BEV research repository.

## Goals

- Present the lab as a professional mining-research group, comparable in structure to Queen's IMS, McGill COSMO, and Laurentian LIMRL.
- Cover Home, Research, People, Publications, News, and Contact.
- Keep every factual claim traceable to a slide, faculty page, or public announcement.
- Let a lab member add or edit content through Decap CMS at `/admin` without editing layout code.
- Produce a review URL for Prof. Bakhtavar before any public announcement.

## Non-goals

- French translation
- WordPress or Google Sites
- Hosting inside the BEV research repository
- Unpublished experiment figures, HAULSIM outputs, or paper drafts
- Contact-form backend
- Automatic Google Scholar scraping
- Custom domain or a `laurentian.ca` path

## Approaches

1. Google Sites, LIMRL style: easy Laurentian editing, weaker industry presentation.
2. WordPress, IMS/COSMO style: familiar academic CMS, heavier hosting.
3. Custom Astro static site with Decap CMS: chosen. Matches the reference information architecture and keeps updates in content files.

## Architecture

Astro builds a static site from content collections. Markdown and JSON files are the source of truth. Decap CMS writes those files through GitHub after a lab member signs in. A static host rebuilds on each commit.

Pages:

- `/` Home: mission, four research themes, featured projects, recent outputs, contact call to action
- `/research` Research: student projects and the critical-minerals supply-chain program
- `/people` People: research leads and graduate researchers
- `/publications` Publications: published papers with DOI links; under-review items labelled as under review
- `/news` News: grants, visits, and public announcements
- `/contact` Contact and join: Bakhtavar lab contact, Sudbury location, graduate inquiry path
- `/admin` Decap CMS

## Visual identity

Laurentian affiliation colours: blue `#06477C`, gold `#FFBE32`, white `#FFFFFF`. The lab identity is distinct from a copy of laurentian.ca. Typography is readable on desktop and mobile. Navigation lists the six public pages.

## Content sources

- `/Users/athifshaffy/Downloads/Final Slides-Ezz-SSMTeam-Sept11_2026.pptx` (8 slides, 11 September 2026)
- https://laurentian.ca/academics/faculty-directory/ebakhtavar
- https://laurentian.ca/academics/faculty-directory/EBenAwuah
- https://laurentian.ca/academics/faculty-directory/amaremi
- CFI JELF listing for Smart and Sustainable Mining Infrastructure
- Laurentian NSERC announcement dated 16 July 2026
- Laurentian faculty news dated 6 March 2025

People named on the slides:

- Research leads: Ezzeddin Bakhtavar, Eugene Ben-Awuah, Ahlam Maremi
- Researchers: Solomon Acheampong (PhD), Qurban Hussain Yar (MASc), Athif Shaffy (MASc)

## Copy rules

- Every factual sentence is tagged to a source in `content/sources/claims.json`.
- Slide photos, diagrams, and videos stay unpublished until the lab confirms reuse rights.
- Public faculty portraits may be linked from Laurentian directory pages. Student photos wait for consent; initials avatars are used instead.
- BEV wording stays at the slide's prototype / laboratory-scale pathway. The site does not claim demonstrated thermal-runaway warning performance, pack-level validation, or unpublished numerical results from the BEV repository.
- Publication status follows the source: published, under review, or accepted abstract.
- Website copy is outreach text, not manuscript text.

## Editor collections

- `people`: name, role, bio, email, photo, scholar link, order
- `projects`: title, lead, problem, goal, status, image
- `publications`: citation, year, venue, DOI, status
- `news`: title, date, summary, source URL
- `site`: homepage intro, contact block, footer

## Testing

- Content schema validation
- Required pages render
- CMS config matches collections
- Copy contains no unpublished BEV metrics
- Desktop and mobile layout check

## Review gate

The first shareable artifact is a preview URL plus the claims checklist. Prof. Bakhtavar reviews names, photos, project wording, and publication status before any public announcement.
