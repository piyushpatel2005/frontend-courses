---
title: Inline styles
slug: inline-styles
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Apply one declaration directly to an HTML element with its style attribute.
seo_title: Inline styles | Introduction to CSS
seo_description: Apply one declaration directly to an HTML element with its style
  attribute.
seo_keywords:
- CSS
- inline styles
hints:
- 'Put `color: purple;` inside the `style` attribute, without braces.'
---

An internal stylesheet uses selectors to find elements. An **inline style** is already attached to its target, so it needs declarations only:

```html
<p style="color: navy;">A note</p>
```

The `style` attribute contains `property: value;` without a selector or braces. It affects this paragraph, not every paragraph. Inline styling is useful for understanding CSS sources, but repeated styles are easier to maintain in a shared stylesheet.

Edit the heading in `index.html`. The separate stylesheet is empty for this exercise.

## Your Tasks

1. Add `style="color: purple;"` to the supplied `<h1>` in `index.html`.

Use **Run** to inspect your change, then **Submit** to check it.
