---
title: "Nested lists"
slug: "nested-lists"
order: 7
language: "html"
summary: "Place a subgroup list inside its parent list item."
seo_title: "Nested lists | Introduction to HTML"
seo_description: "Place a subgroup list inside its parent list item."
seo_keywords: ["HTML", "nested lists", "HTML practice"]
lesson_type: "coding"
runtime: "srcdoc"
---

A list item can contain a smaller list. The inner list belongs inside that item's closing `</li>`, rather than beside the item.

```html
<ul>
  <li>Stationery
    <ul><li>Paper</li><li>Pens</li></ul>
  </li>
  <li>Folders</li>
</ul>
```

Here paper and pens are stationery. Folders remain a separate top-level item. Nest lists only when the content has a real subgroup.

## Exercise

Edit `index.html`.

1. Inside the existing `Tools` item, add a nested `<ul>` with exactly two `<li>` items: `Trowel` and `Rake`, in that order. Keep `Seeds` as the second top-level item.

Run to inspect the indentation and Submit to check the parent-child relationship.
