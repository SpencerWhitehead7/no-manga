import { defineConfig } from "oxlint";

export default defineConfig({
  options: {
    typeAware: true,
    typeCheck: false,
    denyWarnings: true,
    respectEslintDisableDirectives: false,
    reportUnusedDisableDirectives: "error",
  },
  env: {
    builtin: true,
    astro: true,
  },
  plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "jsdoc"],
  ignorePatterns: ["worker-configuration.d.ts", "drizzle/meta/**"],
});
