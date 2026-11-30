import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { productionSite, isIndexablePath } from './src/data/seo-routing.mjs';
import { reviewedDateFor } from './src/data/review-dates.mjs';

const serviceContent = JSON.parse(readFileSync(new URL('./src/data/service-content.json', import.meta.url), 'utf8'));

export default defineConfig({
  site: productionSite,
  trailingSlash: 'never',
  output: 'static',
  integrations: [react(), sitemap({
    filter: (url) => isIndexablePath(new URL(url).pathname),
    // lastmod only where the page records a real review date; no invented dates.
    serialize: (item) => {
      const reviewed = reviewedDateFor(new URL(item.url).pathname, serviceContent);
      return reviewed ? { ...item, lastmod: reviewed } : item;
    }
  })],
  vite: {
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'gsap'
      ]
    }
  }
});
