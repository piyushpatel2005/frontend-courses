---
title: Letter spacing
slug: letter-spacing
order: 8
language: css
runtime: srcdoc
lesson_type: coding
summary: Adjust the space between heading characters using em units.
seo_title: Letter spacing | Introduction to CSS
seo_description: Adjust the space between heading characters using em units.
seo_keywords:
- CSS
- letter spacing
hints:
- Use `letter-spacing` inside `h1`. End the declaration with `;`.
---

Line height separates lines vertically. `letter-spacing` adds or removes horizontal space between characters.

```css
h1 { letter-spacing: 0.02em; }
```

For this property, `em` is relative to the element's own font size. At a heading size of `32px`, `0.02em` adds `0.64px` of spacing. A small heading adjustment does not mean body paragraphs need the same treatment. Negative values tighten characters and can reduce readability.

Your heading's size is supplied. Its font family comes from the browser default. Change only its character spacing. The heading should spread out slightly, while the paragraph keeps its original spacing. At a `32px` heading size, the requested `0.04em` adds `1.28px` of spacing.

## Your Tasks

1. In `style.css`, set `letter-spacing: 0.04em;` in the `h1` rule.

Use **Run** to inspect your change, then **Submit** to check it.
