# Curious

Jack 的三语博客（英文、中文、法语）：<https://curious.verygood.work>

用 [Astro](https://astro.build/) 生成静态页面，托管在 GitHub Pages。没有统计、评论、广告和 Cookie。

## 开始

需要 Node.js 22.23.4 或更新版本。

```sh
npm install
npm run dev        # 本地预览（含草稿）：http://localhost:4321
```

| 命令 | 作用 |
| --- | --- |
| `npm run new -- 文章名` | 新建文章，一次生成三个语言文件 |
| `npm run dev` | 本地预览，能看到草稿 |
| `npm run build` | 生成正式网站到 `dist/`，不含草稿 |
| `npm run preview` | 查看 `dist/` 的正式效果 |
| `npm run check` | 检查类型错误 |

## 写文章

1. 运行 `npm run new -- why-is-the-sky-blue`。文章名会成为网址，只能用小写字母、数字和连字符。
2. 编辑 `src/content/posts/why-is-the-sky-blue/` 里的 `en.md`、`zh.md` 和 `fr.md`。
3. 写完后，把三个文件的 `draft: true` 都改成 `draft: false`。
4. 提交并推送到 `main`，GitHub Actions 会自动部署。

每个文件开头的信息：

```yaml
---
title: "标题"
description: "一句话摘要，用于列表、RSS 和分享卡片"
date: 2026-12-28
tags: [example]
draft: true
---
```

图片放在文章文件夹里，用 `![图片说明](./图片名.jpg)` 引用。

### 发布规则

出现以下情况时，构建会失败，并指出是哪篇文章、哪个文件：

- 正式文章缺少任何一种语言
- 三种语言没有一起发布
- 三个文件的 `date` 或 `tags` 不一致
- 语言文件的名字不是 `en.md`、`zh.md`、`fr.md`

草稿可以暂时缺少某种语言。草稿不会出现在正式网站、RSS、sitemap 和分享图里。但仓库是公开的，**推送上去的草稿，别人能在 GitHub 上看到**。

### 标签

文章里写英文标识，例如 `example`。三种语言的名称登记在 `src/site.config.ts` 的 `TAGS` 里；没有登记的标签直接显示标识。

## 网址

| 语言 | 文章 | RSS |
| --- | --- | --- |
| 英文（默认） | `/posts/文章名/` | `/rss.xml` |
| 中文 | `/zh/posts/文章名/` | `/zh/rss.xml` |
| 法语 | `/fr/posts/文章名/` | `/fr/rss.xml` |

## 修改网站

| 想改什么 | 文件 |
| --- | --- |
| 站名、署名、域名、简介、链接、标签译名 | `src/site.config.ts` |
| 菜单和提示文字的三语翻译 | `src/i18n.ts` |
| 颜色、字体、排版 | `src/styles/global.css` |
| 分享图 | `src/lib/og.ts` |
| 部署 | `.github/workflows/deploy.yml` |

更换域名时，除了改配置文件，还要在 GitHub 仓库的 Settings → Pages 里修改自定义域名，并更新 DNS。
