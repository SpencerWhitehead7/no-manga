import { defineConfig } from "oxfmt";

export default defineConfig({
  astro: true,
  sortImports: true,
  ignorePatterns: ["worker-configuration.d.ts", "drizzle/meta/**"],
});
