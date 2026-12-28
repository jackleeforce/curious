import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { DEFAULT_LANG, HTML_LANG } from './src/i18n';
import { SITE } from './src/site.config';

export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      i18n: { defaultLocale: DEFAULT_LANG, locales: HTML_LANG },
      serialize(item) {
        const main = item.links?.find((l) => l.lang === HTML_LANG[DEFAULT_LANG]);
        return main ? { ...item, links: [...item.links!, { lang: 'x-default', url: main.url }] } : item;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    },
  },
});
