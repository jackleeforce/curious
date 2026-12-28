import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { absolute, HTML_LANG, langPaths, localPath, tagLabel, type Lang } from '../../i18n';
import { getPosts } from '../../lib/posts';
import { SITE } from '../../site.config';

export const getStaticPaths = langPaths;

export const GET: APIRoute = async ({ props }) => {
  const lang = props.lang as Lang;
  const posts = await getPosts(lang);
  return rss({
    title: SITE.name,
    description: SITE.description[lang],
    site: absolute(localPath(lang, '/')),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>${HTML_LANG[lang]}</language><atom:link href="${absolute(localPath(lang, '/rss.xml'))}" rel="self" type="application/rss+xml"/>`,
    items: posts.map((p) => ({
      title: p.entries[lang]!.data.title,
      description: p.entries[lang]!.data.description,
      pubDate: p.date,
      categories: p.tags.map((t) => tagLabel(t, lang)),
      link: absolute(localPath(lang, `/posts/${p.slug}/`)),
    })),
  });
};
