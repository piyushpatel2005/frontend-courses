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
- "Set `width` on `.page-shell`. The percentage follows its container while the rem cap follows the root font."
---

A breakpoint changes rules at a threshold. `min()` instead chooses the smaller of two values continuously.

```css
.panel { width: min(90%, 40rem); }
```

The percentage follows the containing block. The `rem` value follows the document root's font size. In a small container the percentage is smaller. In a larger one, the rem cap wins. The supplied horizontal auto margins share the remaining space to center the panel.

Resize the preview after your change. The panel should grow with its container until it reaches the cap. This function changes one dimension. It does not create grid columns or a breakpoint.

## Your Tasks

1. In `style.css`, set `width: min(90%, 46rem);` in the `.page-shell` rule.

Run at narrow and wide widths. The panel should occupy 90% of its container until that would exceed 46rem, then stop growing and stay centered. Submit checks both branches at two root font sizes. It does not change the number of columns.
