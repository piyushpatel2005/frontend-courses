---
title: ID selectors
slug: target-sea-star-notes
order: 4
language: css
runtime: srcdoc
lesson_type: coding
summary: Use an ID selector to target one uniquely identified heading.
seo_title: ID selectors | Introduction to CSS
seo_description: Use an ID selector to target one uniquely identified heading.
seo_keywords:
- CSS
- id selectors
hints:
- Use `#sea-star-title`, not `.sea-star-title`.
---

A class can label a group. An **ID** identifies one element in a document. The supplied heading has `id="sea-star-title"`. An ID selector begins with `#`:

```css
#page-title { color: navy; }
```

This example selects `id="page-title"`. Your page uses a different ID. Read `index.html` before writing the selector. The `#` at the start of a selector means ID. In a declaration such as `color: #7a1fa2`, it begins a color code instead. Your heading should become purple, while both paragraphs keep their default color.

Keep IDs unique. For repeated visual styling, classes are usually the better choice.

## Your Tasks

1. Add a `#sea-star-title` rule in `style.css` with `color: #7a1fa2;`.

Use **Run** to inspect your change, then **Submit** to check it.
