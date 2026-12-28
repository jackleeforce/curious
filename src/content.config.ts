import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // 每篇文章一个文件夹：src/content/posts/<文章名>/{en,zh,fr}.md
  loader: glob({
    base: './src/content/posts',
    pattern: '*/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    tags: z
      .array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, '标签只能用小写字母、数字和连字符；译名写在 src/site.config.ts'))
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
