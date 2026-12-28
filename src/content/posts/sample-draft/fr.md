---
title: "Brouillon d’exemple : un article, trois langues"
description: "Un exemple qui montre l’aspect d’un article. C’est un brouillon : il n’apparaît jamais sur le site public."
date: 2026-12-28
tags: [example]
draft: true
---

Cet exemple sert à vérifier la mise en page. Il n’apparaît que dans l’aperçu local, et son dossier peut être supprimé à tout moment.

## Texte

Un paragraphe peut contenir du **gras**, de l’*emphase*, du `code` et des [liens](https://docs.astro.build/). Les trois boutons sous le titre mènent à ce même article dans les autres langues.

> Une citation se détache du texte qui l’entoure.

- Chaque article a son propre dossier
- Chaque dossier contient `en.md`, `zh.md` et `fr.md`
- Les trois versions sont publiées ensemble

## Code

```js
const languages = ['en', 'zh', 'fr'];
console.log(`Un article, ${languages.length} langues`);
```

## Tableau

| Langue | Adresse |
| --- | --- |
| Anglais | `/posts/sample-draft/` |
| Chinois | `/zh/posts/sample-draft/` |
| Français | `/fr/posts/sample-draft/` |
