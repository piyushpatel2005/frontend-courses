---
title: Practice a viewport Grid breakpoint
slug: stack-community-stalls
order: 8
language: css
summary: Write a media query that switches three grid columns to one at a 36rem breakpoint.
seo_title: Practice a viewport Grid breakpoint | Introduction to CSS
seo_description: Write a media query that switches three grid columns to one at a
  36rem breakpoint.
seo_keywords:
- CSS
- practice a viewport grid breakpoint
lesson_type: coding
runtime: srcdoc
hints:
- Put `grid-template-columns` inside the `.responsive-grid` rule nested in `@media`.
---

The preceding example changed three columns to one at 36rem. Books, Plants, and Food need the same adjustment here. The supplied stylesheet already defines a three-column grid, a gap, and wrapping card labels. Edit the single TODO inside the supplied `@media` block in `style.css`, rather than changing the HTML.

At the browser’s usual initial 16px font size, 36rem is 576px. A `max-width` query includes that boundary. The query uses the preview viewport, not the width you assign to the grid itself.

## Your Tasks

1. Inside `@media (max-width: 36rem)`, set `.responsive-grid` to `grid-template-columns: 1fr` so the three stalls stack at and below the breakpoint.

Run at narrow and wide preview sizes. With the usual initial font size, 576px should show one column and 577px should show three. Keep the original three-column rule outside the query. Submit checks your 36rem rule and that the three-column layout remains when the rule is inactive. It does not resize its tiny test preview, so use Run at both sizes to see the actual switch. Keep the supplied single media query for this exercise.
