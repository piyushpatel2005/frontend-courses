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
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

A grid's lines are the boundaries of its tracks. Two columns have three column lines: the start, the boundary between columns, and the end. Count from `1` at the start. Negative numbers count backward from the end of the explicitly defined grid, so `-1` means its last line.

In `style.css`, `.card:first-child` selects the first card. Its `grid-column: 1 / -1` declaration gives a start line and an end line separated by `/`. The card covers both columns and the gap between them. This rule belongs on the item; the parent still defines the tracks.

![A featured card runs from line 1 to line -1 across two columns; the other cards occupy the next row.](grid-placement.svg)

## Your Tasks

1. Set `.card:first-child` to `grid-column: 1 / -1;`.

Use **Run** to inspect your change, then **Submit** to check it.
