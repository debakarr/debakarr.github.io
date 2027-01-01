import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://debakarr.github.io',
  integrations: [mdx(), sitemap()],
  // Tags merged into their plural or correctly spelled forms.
  redirects: {
    '/tags/algorithm': '/tags/algorithms',
    '/tags/array': '/tags/arrays',
    '/tags/string': '/tags/strings',
    '/tags/best-practice': '/tags/best-practices',
    '/tags/best-pactice': '/tags/best-practices',
    '/tags/comparision': '/tags/comparison',
    '/categories/best-pactice': '/categories/best-practices',
    '/games/year-zero': '/play/year-zero/',
    '/games/micro-city': '/play/micro-city/',
    '/games/first-contact': '/play/first-contact/',
    '/games/primordial': '/play/primordial/',
    '/games/slingshot': '/play/slingshot/',
    '/games/tiny-universe': '/play/tiny-universe/',
    '/games/character-lab': '/play/character-lab/',
    '/games/paper-glider-post': '/play/paper-glider-post/',
    '/games/tideglass-harbor': '/play/tideglass-harbor/',
    '/games/dune-skimmer': '/play/dune-skimmer/',
    '/games/lunar-alibi': '/play/lunar-alibi/',
    '/games/nichirin-dawn': '/play/nichirin-dawn/',
    '/games/redline-coast': '/play/redline-coast/',
    '/games/coastal-drift': '/play/coastal-drift/',
    '/games/ironline-ops': '/play/ironline-ops/',
    '/games/ancients-rift': '/play/ancients-rift/',
    '/games/apex-stampede': '/play/apex-stampede/',
    '/games/nine-nines': '/play/nine-nines/',
    '/games/shell-golf': '/play/shell-golf/',
    '/games/explain-analyze': '/play/explain-analyze/',
    '/games/seconds-behind': '/play/seconds-behind/',
    '/games/fall-line': '/play/fall-line/',
    '/games/curb-appeal': '/play/curb-appeal/',
    '/games/grand-recall': '/play/grand-recall/',
    '/games/rainline': '/play/rainline/',
    '/games/lakewind': '/play/lakewind/',
    '/games/tabletop-express': '/play/tabletop-express/',
    '/games/sol-luna': '/play/sol-luna/',
    '/games/assets': '/play/assets/',
    '/games/wildborn': '/play/lumiquest/',
    '/games/lumiquest': '/play/lumiquest/',
    '/lumiquest': '/play/lumiquest/',
    '/games/north-bengal-drive': '/north-bengal-drive/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-default',
      },
      defaultColor: false,
    },
  },
});
