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
- Put the column definition on `.workshop-grid`, the parent of all three cards.
---

Flexbox arranged items along one main axis. Grid lets you define a shared set of columns and rows. It is useful when cards should line up with the cards above and below them.

`display: grid` on `.workshop-grid` makes its direct children grid items. A **track** is a column or a row, not an individual card. In `style.css`, `grid-template-columns: repeat(3, 1fr)` defines three column tracks. `repeat(3, ...)` repeats the size three times. It is a shorter way to write `1fr 1fr 1fr`.

The `fr` unit is a share of the available space. Here each column gets one equal share after the two gaps are allowed for. The supplied `gap: 1rem` separates the tracks.

Fractional tracks can still be held open by long content. The supplied `overflow-wrap: anywhere` lets longer labels break onto another line instead. Keep that setup for the next exercise. The later minimum/maximum tracks lesson explains how to control a track’s lower size limit.

![Three equal column tracks containing Map, Snacks, and First aid, after defining the three columns.](grid-tracks.svg)

## Your Tasks

1. Set `.workshop-grid` to `grid-template-columns: repeat(3, 1fr);`.

Edit the column definition at the TODO inside `.workshop-grid` in `style.css`. Run the starter first: Grid is active, but the cards stack in one column. After your edit, Map, Snacks, and First aid should occupy three equal columns in one row. Submit checks the shared tracks and their effective layout at two available widths.
