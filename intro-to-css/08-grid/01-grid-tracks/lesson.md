---
title: Grid containers and tracks
slug: grid-tracks
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Define three shared column tracks in a grid container.
seo_title: Grid containers and tracks | Introduction to CSS
seo_description: Define three shared column tracks in a grid container.
seo_keywords:
- CSS
- grid containers and tracks
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

Flexbox arranged items along one main axis. Grid lets you define a shared set of columns and rows. It is useful when cards should line up with the cards above and below them.

`display: grid` on `.workshop-grid` makes its direct children grid items. A **track** is a column or a row, not an individual card. In `style.css`, `grid-template-columns: repeat(3, 1fr)` defines three column tracks. `repeat(3, ...)` repeats the size three times; it is a shorter way to write `1fr 1fr 1fr`.

The `fr` unit is a share of the available space. Here each column gets one equal share after the two gaps are allowed for. The supplied `overflow-wrap: anywhere` on the cards lets a long word break if it would otherwise force a track wider than its share. This matters for longer labels in the next exercise. A bare `1fr` has an automatic minimum; long content can keep a track wider than an equal share. When the design needs tracks that may shrink below that content minimum, `minmax(0, 1fr)` gives an explicit zero lower bound. Text still needs a sensible wrapping rule, or it can paint outside its smaller track. The supplied `gap: 1rem` separates the tracks.

![Three equal column tracks containing Map, Snacks, and First aid, after defining the three columns.](grid-tracks.svg)

## Your Tasks

1. Set `.workshop-grid` to `grid-template-columns: repeat(3, 1fr);`.

Use **Run** to inspect your change, then **Submit** to check it.
