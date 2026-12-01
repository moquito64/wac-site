// @ts-check
import { defineConfig } from 'astro/config';

// Static build — Cloudflare Pages serves ./dist directly, no worker needed.
// https://astro.build/config
export default defineConfig({
  site: 'https://penwulf.com',
  markdown: {
    // Code colours come from the --astro-code-* tokens in global.css.
    shikiConfig: { theme: 'css-variables' },
  },
});
