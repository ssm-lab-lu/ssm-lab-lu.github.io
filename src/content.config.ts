import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const people = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/people" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(["leads", "researchers", "alumni"]),
    order: z.number(),
    email: z.string().optional(),
    photo: z.string().optional(),
    scholar: z.string().url().optional(),
    profile: z.string().url().optional(),
    orcid: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    affiliation: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    lead: z.string(),
    theme: z.string(),
    status: z.string(),
    order: z.number(),
    problem: z.string(),
    goal: z.string(),
    output: z.string(),
    image: z.string().optional(),
  }),
});

const reviewProjects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/option-b/projects" }),
  schema: z.object({
    title: z.string(),
    lead: z.string(),
    person: z.string().optional(),
    theme: z.string(),
    summary: z.string().optional(),
    illustration: z.enum(["planning", "sensing", "battery", "supply"]).optional(),
    status: z.string(),
    order: z.number(),
    problem: z.string(),
    goal: z.string(),
    output: z.string(),
    image: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    citation: z.string(),
    year: z.number(),
    venue: z.string(),
    doi: z.string().optional(),
    status: z.enum(["published", "accepted", "under-review", "accepted-abstract"]),
    order: z.number(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    sourceUrl: z.string().url(),
    sourceLabel: z.string(),
  }),
});

const achievements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/achievements" }),
  schema: z.object({
    title: z.string(),
    year: z.number().optional(),
    kind: z.enum(["grant", "award", "recognition", "publication"]),
    sourceUrl: z.string().url(),
    sourceLabel: z.string(),
    image: z.string().optional(),
    order: z.number(),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/site" }),
  schema: z.object({
    labName: z.string(),
    shortName: z.string(),
    tagline: z.string(),
    intro: z.string(),
    mission: z.string(),
    contactEmail: z.string(),
    contactPhone: z.string(),
    office: z.string(),
    address: z.string(),
    footer: z.string(),
  }),
});

export const collections = { people, projects, reviewProjects, publications, news, achievements, site };
