import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sito multilingua con URL separati per lingua (/en, /it, /es) e hreflang.
export default defineConfig({
  site: 'https://lorenzomacovei.com',
  // the dark tool bar Astro adds at the bottom of the local preview (never published)
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'it', 'es'],
    routing: { prefixDefaultLocale: true },
  },
  integrations: [
    sitemap({
      // Bozze escluse dalla sitemap (vedi draft in src/data/journal.ts).
      filter: (page) => !page.includes('/choco-el-valle-bahia-solano-'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', it: 'it', es: 'es' },
      },
    }),
  ],
});
