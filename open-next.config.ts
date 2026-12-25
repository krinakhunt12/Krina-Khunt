import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

const config = {
  // Every page is built ahead of time and served as-is, so no cache storage is needed.
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // `npm run build` runs OpenNext, so OpenNext must call Next directly rather than that script.
  buildCommand: 'npx next build',
};

export default config;
