import { defineConfig } from "astro/config";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: githubPages ? "https://ssm-lab-lu.github.io" : "https://ssm-lab.local",
  base: "/",
  trailingSlash: "ignore",
});
