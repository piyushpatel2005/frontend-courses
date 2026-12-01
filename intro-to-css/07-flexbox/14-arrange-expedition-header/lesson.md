---
title: Practice spacing and alignment in navigation
slug: arrange-expedition-header
order: 14
language: css
summary: Combining flex direction, main-axis spacing, alignment, and gaps creates
  a dependable one-dimensional layout.
seo_title: Practice spacing and alignment in navigation | Introduction to CSS
seo_description: Combining flex direction, main-axis spacing, alignment, and gaps
  creates a dependable one-dimensional layout.
seo_keywords:
- CSS
- practice spacing and alignment in navigation
lesson_type: coding
hints:
- 'The outer `.nav-row` has two flex items: its title and link group.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

Use the preceding two-group layout for a Day walk header with Route and Checklist links. The title and link group are already separate direct children of `.nav-row`. The inner links and their styling are supplied.

The outer `.nav-row` already uses `display: flex`, so the two groups share a row. Edit its marked rules in `style.css` to adjust spacing and alignment independently. With the supplied row direction, `justify-content` distributes horizontal room and `align-items` handles vertical alignment.

## Your Tasks

1. Set `.nav-row` to `justify-content: space-between`.
2. Set `.nav-row` to `align-items: center`.

Run Preview and Submit after each step. First the groups move apart. Then their vertical centers line up. Narrow the preview to see the spare room decrease while the supplied gap remains. Below the space needed by the title, links, padding, and gap, this fixed-row example can overflow. Later responsive lessons adapt layouts to smaller viewports.
