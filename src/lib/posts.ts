import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LANG, LANGS, type Lang } from '../i18n';

type Entry = CollectionEntry<'posts'>;

export interface Post {
  slug: string;
  draft: boolean;
  date: Date;
  tags: string[];
  /** 正式文章三种语言必定齐全；草稿可以暂缺。 */
  entries: Partial<Record<Lang, Entry>>;
  langs: Lang[];
}

const isLang = (s: string): s is Lang => (LANGS as readonly string[]).includes(s);
const files = (langs: Lang[]) => langs.map((l) => `${l}.md`).join('、');

/** 把同一文件夹的语言文件合成一篇文章，并检查能否发布。有问题就让构建失败。 */
function assemble(all: Entry[]): Post[] {
  const bySlug = new Map<string, Partial<Record<Lang, Entry>>>();
  const problems: string[] = [];

  for (const entry of all) {
    const [slug, name] = entry.id.split('/');
    if (!isLang(name)) {
      problems.push(`${slug}：不认识的文件 ${name}.md，文件名只能是 ${files([...LANGS])}`);
      continue;
    }
    bySlug.set(slug, { ...bySlug.get(slug), [name]: entry });
  }

  const posts: Post[] = [];
  for (const [slug, entries] of bySlug) {
    const langs = LANGS.filter((l) => entries[l]);
    const published = langs.filter((l) => !entries[l]!.data.draft);
    const draft = published.length === 0;

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      problems.push(`${slug}：文件夹名会成为网址，只能用小写字母、数字和连字符`);
    }
    if (!draft) {
      const missing = LANGS.filter((l) => !entries[l]);
      const stillDraft = langs.filter((l) => entries[l]!.data.draft);
      if (missing.length) problems.push(`${slug}：正式文章缺少 ${files(missing)}`);
      if (stillDraft.length) problems.push(`${slug}：${files(stillDraft)} 仍是 draft: true，三种语言要一起发布`);

      const key = (l: Lang) => JSON.stringify([entries[l]!.data.date, [...entries[l]!.data.tags].sort()]);
      if (new Set(langs.map(key)).size > 1) problems.push(`${slug}：三个文件的 date 和 tags 必须一致`);
    }

    const main = entries[DEFAULT_LANG] ?? entries[langs[0]]!;
    posts.push({ slug, draft, langs, entries, date: main.data.date, tags: main.data.tags });
  }

  if (problems.length) {
    throw new Error(`文章检查未通过：\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  }
  return posts.sort((a, b) => b.date.getTime() - a.date.getTime() || a.slug.localeCompare(b.slug));
}

/** 所有页面、RSS 和分享图都从这里取文章。草稿只在 npm run dev 时可见。 */
export async function getPosts(lang?: Lang): Promise<Post[]> {
  const posts = assemble(await getCollection('posts'));
  return posts.filter((p) => (import.meta.env.DEV || !p.draft) && (!lang || p.entries[lang]));
}

export const tagsOf = (posts: Post[]) => [...new Set(posts.flatMap((p) => p.tags))].sort();
