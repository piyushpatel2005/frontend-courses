---
title: Grid line placement
slug: grid-placement
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Span a grid item from the first to the last explicit column line.
seo_title: Grid line placement | Introduction to CSS
seo_description: Span a grid item from the first to the last explicit column line.
seo_keywords:
- CSS
- grid line placement
hints:
- Put `grid-column` on `.card:first-child`, not on the grid container.
---

A grid's lines are the boundaries of its tracks. Two columns have three column lines: line `1` at the start, line `2` between the columns, and line `3` at the end. A placement from `1 / 2` covers just the first column, not two columns. Count from `1` at the start. Negative numbers count backward from the end of the explicitly defined grid, so `-1` means its last line.

In `style.css`, `.card:first-child` selects the first card. Its `grid-column: 1 / -1` declaration gives a start line and an end line separated by `/`. The card covers both columns and the gap between them. This rule belongs on the item. The parent still defines the tracks. In this two-column grid, `-1` names the same boundary as `3`. Once the first card occupies both tracks, the browser places the next two cards in the next row.

![A featured card runs from line 1 to line -1 across two columns. The other cards occupy the next row.](grid-placement.svg)

## Your Tasks

1. Set `.card:first-child` to `grid-column: 1 / -1;`.

Edit `.card:first-child` in `style.css`, not `.feature-grid`. In the starter, Map and Snacks share the first row. After your change, the highlighted Map card should reserve the whole first row. Snacks and First aid should sit side by side below it. A large `width` alone would not reserve those grid cells. Run to inspect that arrangement, then Submit to check line placement and geometry.
