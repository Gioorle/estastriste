// @ts-check
import { defineConfig } from "astro/config";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: githubPages ? "https://gioorle.github.io" : "https://estastriste.com",
  base: githubPages ? "/estastriste" : "/",
  output: "static",
});
