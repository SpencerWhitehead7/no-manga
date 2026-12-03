import cloudflare from "@astrojs/cloudflare";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: cloudflare({
    // TODO: get it working with cloudflare's optimization/CDN service
    imageService: "passthrough",
  }),
  session: false,
});
