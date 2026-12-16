import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://loganponik.com',
  trailingSlash: 'always',
  server: {
    port: 3001,
  },
  integrations: [sitemap()],
});
