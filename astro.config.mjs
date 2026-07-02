import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Override the site URL via ASTRO_SITE when needed. */
const site = process.env.ASTRO_SITE ?? 'https://theaavro.in';
const base = process.env.ASTRO_BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'never',
  server: {
    port: 3000,
  },
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: {
    server: {
      port: 3000,
      strictPort: true,
    },
    preview: {
      port: 3000,
      strictPort: true,
    },
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
