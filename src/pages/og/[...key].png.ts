import type { APIRoute, GetStaticPaths } from 'astro';
import { LANGS } from '../../i18n';
import { renderCard } from '../../lib/og';
import { getPosts } from '../../lib/posts';
import { SITE } from '../../site.config';

// /og/en.png 给普通页面用，/og/en/文章名.png 给文章用
export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return LANGS.flatMap((lang) => [
    { params: { key: lang }, props: { lang, title: SITE.name } },
    ...posts
      .filter((p) => p.entries[lang])
      .map((p) => ({ params: { key: `${lang}/${p.slug}` }, props: { lang, title: p.entries[lang]!.data.title } })),
  ]);
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderCard(props.title, props.lang)), {
    headers: { 'Content-Type': 'image/png' },
  });
