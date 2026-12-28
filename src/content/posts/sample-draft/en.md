---
title: "Sample draft: one post, three languages"
description: "A sample that shows how a post looks. It is a draft, so it never reaches the public site."
date: 2026-12-28
tags: [example]
draft: true
---

This sample exists to check the layout. It shows up in the local preview only, and you can delete its folder at any time.

## Text

A paragraph can hold **bold text**, *emphasis*, `inline code` and [links](https://docs.astro.build/). The three buttons under the title lead to this same post in the other languages.

> A quotation is set apart from the text around it.

- Each post has its own folder
- Each folder holds `en.md`, `zh.md` and `fr.md`
- All three are published together

## Code

```js
const languages = ['en', 'zh', 'fr'];
console.log(`One post, ${languages.length} languages`);
```

## Table

| Language | Address |
| --- | --- |
| English | `/posts/sample-draft/` |
| Chinese | `/zh/posts/sample-draft/` |
| French | `/fr/posts/sample-draft/` |
