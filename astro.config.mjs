import { defineConfig } from "astro/config";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: githubPages ? "https://athifashaffy.github.io" : "https://ssm-lab.local",
  base: githubPages ? "/ssm-lab-website" : "/",
  trailingSlash: "ignore",
});
