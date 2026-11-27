---
title: "Inline and block quotations"
slug: "inline-and-block-quotations"
order: 9
language: "html"
lesson_type: "coding"
summary: "Distinguish a quotation inside a sentence from a standalone quoted paragraph."
seo_title: "Inline and block quotations | Introduction to HTML"
seo_description: "Distinguish a quotation inside a sentence from a standalone quoted paragraph."
seo_keywords: ["HTML", "inline and block quotations", "HTML practice"]
runtime: "srcdoc"
---

A quotation can fit inside a sentence or stand on its own. You can use `q` for the quotation inside a sentence. If you want to create a separate paragraph with for a quote from a book, you can use `<blockquote>`.

```html
<p>The note reads, <q>Please close the door.</q></p>
<blockquote>
  <p>Please leave the room as you found it.</p>
</blockquote>
```

![A sentence holds an inline quotation, while a separate block quotation holds its own paragraph.](quotation-structure.svg)

The short quote `q` can be inside its paragraph. 

The separate quotation `blockquote` contains its own paragraph. Do not use `blockquote` only to indent ordinary text.


## Exercise

Edit `index.html` to mark the two supplied sample quotations.

1. In the first paragraph, wrap only `Return books here.` with `<q>`.
2. Wrap the entire second paragraph in a `<blockquote>` so the paragraph is inside the quotation.

**Run** to compare the structures, then **Submit**.
