---
title: "Marking outdated text"
slug: "strikethrough-text"
order: 7
language: "html"
lesson_type: "coding"
summary: "Mark outdated wording while leaving its replacement current using strikethrough."
seo_title: "Marking outdated text | Introduction to HTML"
seo_description: "Mark outdated wording while leaving its replacement current."
seo_keywords: ["HTML", "marking outdated text", "HTML practice"]
runtime: "srcdoc"
---

Some text stays visible even when it is no longer accurate. The `<s>` (strikethrough) element marks that change in relevance.

```html
<p>Available sizes: <s>small</s> medium large.</p>
```

Browsers usually draw a line through `s` element. The meaning is more useful than the line. In above example code, size *small* is listed, but is no longer available so it's wrapped inside the `s` tag.

## Exercise

Edit `index.html`.

1. Wrap only `Monday` in `s` tag to mark the outdated opening day. Leave `Tuesday` outside the wrapper.

Run to inspect the notice and Submit to check its meaning.
