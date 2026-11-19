---
title: "Description lists"
slug: "description-lists"
order: 5
language: "html"
lesson_type: "coding"
summary: "Complete a term-description pair in a glossary."
seo_title: "Description lists | Introduction to HTML"
seo_description: "Complete a term-description pair in a glossary."
seo_keywords: ["HTML", "description lists", "HTML practice"]
runtime: "srcdoc"
---

A glossary pairs terms with meanings rather than numbering steps. Use `<dl>` around the group, `<dt>` for each term, and `<dd>` for its description.

```html
<dl>
  <dt>Paperback</dt>
  <dd>A book with a flexible cover.</dd>
</dl>
```

A description list uses `dt` and `dd`, not `li`. In this simple one-description-per-term pattern, put the explanation directly after its term.

## Exercise

Edit `index.html`.

1. After the supplied `<dt>Compost</dt>`, add a `<dd>` containing `Decomposed material that enriches soil.` inside the existing list.

Run to inspect the pair, then Submit.
