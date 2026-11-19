---
title: "Choosing list types"
slug: "choosing-list-types"
order: 8
language: "html"
summary: "Build ordered steps, unordered supplies, and term-description pairs."
seo_title: "Choosing list types | Introduction to HTML"
seo_description: "Build ordered steps, unordered supplies, and term-description pairs."
seo_keywords: ["HTML", "choosing list types", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

Choose a list by what its content means. A sequence uses `ol`, a collection uses `ul`, and terms with explanations use `dl`. This page brings those choices together without adding new syntax.

```html
<ol><li>Open the box</li><li>Read the instructions</li></ol>
<ul><li>Paper</li><li>Pens</li></ul>
<dl><dt>Draft</dt><dd>A version ready for review.</dd></dl>
```

## Exercise

Edit `index.html` under the supplied headings. Choose your own ordinary gardening text.

1. Under `Planting steps`, add one `<ol>` containing at least three non-empty `<li>` steps.
2. Under `Supplies`, add one `<ul>` containing at least three non-empty `<li>` items.
3. Under `Terms`, add one `<dl>` with at least two non-empty `<dt>` terms, each immediately followed by a non-empty `<dd>` explanation.

Run to compare the three structures. Submit checks each complete list as one outcome.
