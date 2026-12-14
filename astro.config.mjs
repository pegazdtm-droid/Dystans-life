// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dystans.life',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
