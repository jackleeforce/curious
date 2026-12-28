/** 站点配置：站名、署名、域名、简介和标签译名都在这里改。 */
export const SITE = {
  name: 'Curious',
  author: 'Jack',
  url: 'https://curious.verygood.work',

  /** 首页副标题、About 页和搜索摘要共用这一句简介。 */
  description: {
    en: 'Curious is Jack’s blog about things worth asking about.',
    zh: 'Curious 是 Jack 的博客，写一些值得追问的事。',
    fr: 'Curious est le blog de Jack, consacré à ce qui mérite qu’on s’interroge.',
  },

  links: [
    { label: 'X', url: 'https://x.com/jackleeforce' },
    { label: 'GitHub', url: 'https://github.com/jackleeforce' },
  ],

  /** X 分享卡片的作者账号。 */
  xHandle: '@jackleeforce',
};

/**
 * 标签译名。文章里写左边的英文标识，页面按语言显示右边的名称。
 * 没有登记的标签会直接显示标识本身。
 */
export const TAGS: Record<string, { en: string; zh: string; fr: string }> = {
  example: { en: 'Example', zh: '示例', fr: 'Exemple' },
  christmas: { en: 'Christmas', zh: '圣诞节', fr: 'Noël' },
  culture: { en: 'Culture', zh: '文化', fr: 'Culture' },
  reddit: { en: 'Reddit', zh: 'Reddit', fr: 'Reddit' },
};
