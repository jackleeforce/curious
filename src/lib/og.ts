import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { HTML_LANG, type Lang } from '../i18n';
import { SITE } from '../site.config';

const font = (file: string) => readFile(resolve('node_modules/@fontsource', file));

// 字体来自 npm 包，本机和 GitHub Actions 生成的图一致。
const loadFonts = async () => {
  const [latin, latinExt, chinese] = await Promise.all([
    font('bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff2'),
    font('bricolage-grotesque/files/bricolage-grotesque-latin-ext-700-normal.woff2'),
    font('noto-sans-sc/files/noto-sans-sc-chinese-simplified-700-normal.woff2'),
  ]);
  return [
    { name: 'Latin', data: latin, weight: 700 as const },
    { name: 'LatinExt', data: latinExt, weight: 700 as const },
    { name: 'Chinese', data: chinese, weight: 700 as const },
  ];
};
let fonts: ReturnType<typeof loadFonts> | undefined;

const MARK = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100"><path d="M8 32C8 16 18 7 31 7s22 9 22 22c0 18-23 17-23 37" fill="none" stroke="#143029" stroke-width="13"/><circle cx="30" cy="89" r="9.5" fill="#C9155F"/></svg>`,
).toString('base64')}`;

const h = (type: string, style: object, children?: unknown, props = {}) => ({
  type,
  props: { style, children, ...props },
});

/** 1200×630 分享图 */
export async function renderCard(title: string, lang: Lang): Promise<Buffer> {
  const length = [...title].reduce((n, c) => n + (/[\u2e80-\uffef]/.test(c) ? 2 : 1), 0);
  const size = length <= 24 ? 96 : length <= 56 ? 76 : 60;
  const fontFamily = lang === 'zh' ? 'Chinese, Latin, LatinExt' : 'Latin, LatinExt, Chinese';

  const card = h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: '#EEF3EE', color: '#143029', padding: '64px 72px', fontFamily },
    [
      h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 710, height: 502 }, [
        h(
          'div',
          { display: 'block', fontSize: size, lineHeight: lang === 'zh' ? 1.3 : 1.12, letterSpacing: lang === 'zh' ? 0 : '-0.02em', lineClamp: 4 },
          title,
        ),
        h('div', { display: 'flex', fontSize: 34, fontFamily: 'Latin, LatinExt, Chinese' }, [
          h('div', { display: 'flex' }, SITE.name),
          h('div', { display: 'flex', color: '#4F665E', marginLeft: 20 }, SITE.author),
        ]),
      ]),
      h('img', { position: 'absolute', right: 72, top: 64 }, undefined, { src: MARK, width: 301, height: 502 }),
    ],
    { lang: HTML_LANG[lang] },
  );

  fonts ??= loadFonts();
  const svg = await satori(card as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await fonts });
  return new Resvg(svg).render().asPng();
}
