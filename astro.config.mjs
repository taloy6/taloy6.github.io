// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://taloy6.github.io',
  integrations: [preact()],
  redirects: {
    '/blog/blog-system/bilingual-reading-and-typography-standard':
      '/en/blog/blog-system/bilingual-reading-and-typography-standard',
  },
});
