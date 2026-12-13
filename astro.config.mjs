import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://villaaccessgreen.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/si'),
    }),
  ],
  image: {
    // Use Sharp (bundled) for local image optimisation -> webp output
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  vite: {
    css: {
      devSourcemap: true,
    },
  },
});
