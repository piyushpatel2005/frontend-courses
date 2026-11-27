---
title: "Delete and Insert Tags"
slug: "delete-insert-tags"
order: 8
language: "html"
lesson_type: "coding"
summary: "Distinguish no-longer-relevant text from deleted and inserted revisions."
seo_title: "Delete and Insert Tags | Introduction to HTML"
seo_description: "Distinguish no-longer-relevant text from deleted and inserted revisions."
seo_keywords: ["HTML strikethrough", "HTML s element", "HTML del element", "HTML ins element"]
runtime: "srcdoc"
---

An outdated information can use `s` tag. Sometimes, you may want to show revision records, i.e. what a web page owner removed and/or added. If you removed a text, you can use `<del>` (deleted text) tag for this and use `<ins>` (inserted text) for its replacement. The text remains in the document, but its clearly visible how it was revised.

> Note: `s` only strikes through text, but `del` and `ins` shows a revision to original text.

```html
<p>Draft: <del>Bring a pen.</del> <ins>Bring a pencil.</ins></p>
```

Browsers often strike through deletions and underlines insertions.

## Exercise

Edit `index.html`. This notice combines an outdated day with a separate wording revision.

1. In the first paragraph, mark only `Tuesday` as no longer current with `<s>` tag.
2. In the second paragraph, mark `Bring two tools.` as removed with `<del>`.
3. In the second paragraph, mark `Bring one tool.` as added with `<ins>`.

Run to inspect the notice; Submit checks the elements rather than just their appearance.
