---
title: Fluid width with min
slug: fluid-sizing
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Choose a percentage width that stops growing at a rem cap.
seo_title: Fluid width with min | Introduction to CSS
seo_description: Choose a percentage width that stops growing at a rem cap.
seo_keywords:
- CSS
- fluid width with min
hints:
- Use `width` inside `.page-shell`; end the declaration with `;`.
---

A breakpoint changes rules at a threshold. `min()` instead chooses the smaller of two values continuously.

```css
.panel { width: min(90%, 40rem); }
```

The percentage follows the containing block. The `rem` value follows the document root's font size. On a small container, `90%` is smaller; on a large one, the `40rem` cap wins. The supplied horizontal auto margins share the remaining space to center the panel.

Resize the preview after your change. The panel should grow with its container until it reaches the cap. This function changes one dimension; it does not create grid columns or a breakpoint.

## Your Tasks

1. In `style.css`, set `width: min(90%, 46rem);` in the `.page-shell` rule.

Use **Run** to inspect your change, then **Submit** to check it.
