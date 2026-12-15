import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

const config = {
  // Every page is prerendered, so the cache is read-only and ships with the assets.
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // "pnpm build" runs OpenNext, so OpenNext must call Next.js directly.
  buildCommand: "pnpm exec next build",
};
export default config;
