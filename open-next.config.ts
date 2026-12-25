import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// Every page is built ahead of time and served as-is, so no cache storage is needed.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
