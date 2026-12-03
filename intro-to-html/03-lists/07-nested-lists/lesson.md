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

A list can be nested inside another list. 

```html
<ul>
  <li>Stationery
    <ul>
      <li>Paper</li>
      <li>Pens</li>
    </ul>
  </li>
  <li>Folders</li>
</ul>
```

Here, paper and pens are stationery. Folders remain a separate top-level item.

## Exercise

Edit `index.html`.

1. Inside the existing `Buy groceries` item, add a nested `<ul>` with exactly two `<li>` items `Milk` and `Eggs`, in that order.

Run to inspect the indentation and Submit to check the parent-child relationship.
