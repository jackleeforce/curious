// 用法：npm run new -- 文章名
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('用法：npm run new -- 文章名\n文章名会成为网址，只能用小写字母、数字和连字符，例如 why-is-the-sky-blue');
  process.exit(1);
}

const dir = join(fileURLToPath(new URL('../src/content/posts/', import.meta.url)), slug);
if (existsSync(dir)) {
  console.error(`已经存在：src/content/posts/${slug}，没有改动任何文件。`);
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const text = {
  en: ['Title', 'One-sentence summary', 'Write here.'],
  zh: ['标题', '一句话摘要', '在这里写正文。'],
  fr: ['Titre', 'Résumé en une phrase', 'Écrivez ici.'],
};

mkdirSync(dir, { recursive: true });
for (const [lang, [title, description, body]] of Object.entries(text)) {
  writeFileSync(
    join(dir, `${lang}.md`),
    `---\ntitle: "${title}"\ndescription: "${description}"\ndate: ${date}\ntags: []\ndraft: true\n---\n\n${body}\n`,
  );
  console.log(`已创建 src/content/posts/${slug}/${lang}.md`);
}
console.log(`\n预览：npm run dev，然后打开 http://localhost:4321/posts/${slug}/`);
