import { SITE, TAGS } from './site.config';

export const LANGS = ['en', 'zh', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** html lang 与 hreflang 使用的语言代码。 */
export const HTML_LANG: Record<Lang, string> = { en: 'en', zh: 'zh-Hans', fr: 'fr' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', zh: 'zh_CN', fr: 'fr_FR' };

/** 切换按钮的顺序和名称。 */
export const SWITCH: { lang: Lang; label: string }[] = [
  { lang: 'zh', label: '中文' },
  { lang: 'en', label: 'English' },
  { lang: 'fr', label: 'Français' },
];

export const UI = {
  en: {
    question: 'Curious',
    questionText: 'Curious?',
    skip: 'Skip to content',
    menu: 'Main menu',
    language: 'Language',
    posts: 'Posts',
    tags: 'Tags',
    about: 'About',
    draft: 'Draft',
    empty: 'No posts yet. The first one will appear here.',
    noTags: 'No tags yet. They appear with the first post.',
    allPosts: 'All posts',
    allTags: 'All tags',
    tagTitle: (t: string) => `Posts tagged “${t}”`,
    notFound: 'Page not found',
    notFoundText: 'This address doesn’t match any page. It may have moved, or the link may be mistyped.',
    rss: 'RSS feed',
    unavailable: 'Not available in this language yet',
  },
  zh: {
    question: '好奇',
    questionText: '好奇？',
    skip: '跳到正文',
    menu: '主菜单',
    language: '语言',
    posts: '文章',
    tags: '标签',
    about: '关于',
    draft: '草稿',
    empty: '还没有文章，第一篇发布后会出现在这里。',
    noTags: '还没有标签，第一篇文章发布后会出现在这里。',
    allPosts: '全部文章',
    allTags: '全部标签',
    tagTitle: (t: string) => `标签：${t}`,
    notFound: '找不到这个页面',
    notFoundText: '这个网址没有对应的页面。页面可能已经移走，也可能是链接写错了。',
    rss: 'RSS 订阅',
    unavailable: '暂时没有这个语言的版本',
  },
  fr: {
    question: 'Curieux',
    questionText: 'Curieux\u202f?',
    skip: 'Aller au contenu',
    menu: 'Menu principal',
    language: 'Langue',
    posts: 'Articles',
    tags: 'Étiquettes',
    about: 'À propos',
    draft: 'Brouillon',
    empty: 'Aucun article pour l’instant. Le premier apparaîtra ici.',
    noTags: 'Aucune étiquette pour l’instant. Elles apparaîtront avec le premier article.',
    allPosts: 'Tous les articles',
    allTags: 'Toutes les étiquettes',
    tagTitle: (t: string) => `Articles étiquetés «\u00a0${t}\u00a0»`,
    notFound: 'Page introuvable',
    notFoundText: 'Cette adresse ne correspond à aucune page. Elle a peut-être changé, ou le lien contient une erreur.',
    rss: 'Flux RSS',
    unavailable: 'Pas encore disponible dans cette langue',
  },
} as const;

/** 英文没有前缀，其他语言加 /zh 或 /fr。path 以 / 开头。 */
export const localPath = (lang: Lang, path: string) =>
  lang === DEFAULT_LANG ? path : `/${lang}${path}`;

export const absolute = (path: string) => new URL(path, SITE.url).href;

export const tagLabel = (tag: string, lang: Lang) => TAGS[tag]?.[lang] ?? tag;

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat({ en: 'en-US', zh: 'zh-CN', fr: 'fr-FR' }[lang], {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);

/** [...lang] 路由的参数：英文为 undefined，即没有前缀。 */
export const langPaths = () =>
  LANGS.map((lang) => ({
    params: { lang: lang === DEFAULT_LANG ? undefined : lang },
    props: { lang },
  }));
