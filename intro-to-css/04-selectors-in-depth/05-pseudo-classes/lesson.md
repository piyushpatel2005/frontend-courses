---
title: "The :first-child pseudo-class"
slug: pseudo-classes
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Select the first element child with a CSS pseudo-class.
seo_title: "The :first-child pseudo-class | Introduction to CSS"
seo_description: Select the first element child with a CSS pseudo-class.
seo_keywords:
- CSS
- "the :first-child pseudo-class"
hints:
- Use `font-weight` inside `.reading-list li:first-child`. End the declaration with
  `;`.
---

A **pseudo-class** is a colon followed by a condition. It selects an existing element rather than creating content. `:first-child` matches an element that is its parent's first element child.

```css
li:first-child { font-weight: 700; }
```

`font-weight` controls stroke weight: `400` is normal and `700` is bold in this example. The condition means first child, not first matching `li` anywhere in a document. If another element comes before the list item in the same parent, that item is not the first child. Whitespace and HTML comments are not element children, so they do not change which list item matches.

The supplied list contains two items. Make only the first bold. The form's hover and focus styling is supplied here. Leave those rules alone for this task. You will write the interactive conditions next.

## Your Tasks

1. In `style.css`, set `font-weight: 700;` in the `.reading-list li:first-child` rule.

Use **Run** to inspect your change, then **Submit** to check it.
