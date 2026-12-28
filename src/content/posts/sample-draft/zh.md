---
title: "草稿示例：一篇文章，三种语言"
description: "这篇示例用来展示文章的样子。它是草稿，不会出现在正式网站上。"
date: 2026-12-28
tags: [example]
draft: true
---

这篇示例只用来检查排版。它只在本地预览里出现，随时可以删掉整个文件夹。

## 文字

段落里可以有**粗体**、*强调*、`行内代码`和[链接](https://docs.astro.build/)。标题下方的三个按钮，会带你到这篇文章的其他语言版本。

> 引用会和周围的文字区分开来。

- 每篇文章一个文件夹
- 文件夹里有 `en.md`、`zh.md` 和 `fr.md`
- 三种语言一起发布

## 代码

```js
const languages = ['en', 'zh', 'fr'];
console.log(`一篇文章，${languages.length} 种语言`);
```

## 表格

| 语言 | 网址 |
| --- | --- |
| 英文 | `/posts/sample-draft/` |
| 中文 | `/zh/posts/sample-draft/` |
| 法语 | `/fr/posts/sample-draft/` |
