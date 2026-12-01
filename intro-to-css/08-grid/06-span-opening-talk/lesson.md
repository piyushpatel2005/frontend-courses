---
title: Practice Grid item line placement
slug: span-opening-talk
order: 6
language: css
summary: '`grid-column` lets an item occupy selected grid tracks.'
seo_title: Practice Grid item line placement | Introduction to CSS
seo_description: '`grid-column` lets an item occupy selected grid tracks.'
seo_keywords:
- CSS
- practice grid item line placement
lesson_type: coding
hints:
- '`1 / -1` names the first and last explicit column lines.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

The preceding lesson placed one card across both columns. This starter puts Opening talk and Crafts in the first row, with Games starting the next row. Here the Opening talk should take the full width, with Crafts and Games side by side below it.

The two-column grid, gaps, and orange highlight are supplied. Edit the existing `.card:first-child` rule in `style.css`. The `:first-child` condition picks the first card among its siblings.

## Your Tasks

1. Set the first card's `grid-column` to `1 / -1`, from the first to the last explicit column line.

Run Preview. Opening talk should cover both tracks and the space between them, while the next two cards fill the row below. Submit to check the placement. Keep the two-column definition on `.feature-grid`. Setting a large width alone would not reserve those grid cells.
