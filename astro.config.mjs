// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is the public URL. Astro uses it to build absolute links
// (sitemap, RSS, social previews). If you buy a domain later, change it here.
export default defineConfig({
  site: 'https://marcobm1.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
