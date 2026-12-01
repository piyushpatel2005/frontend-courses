---
title: Practice equal Grid columns
slug: arrange-volunteer-shifts
order: 2
language: css
summary: Grid creates explicit rows and columns, called tracks.
seo_title: Practice equal Grid columns | Introduction to CSS
seo_description: Grid creates explicit rows and columns, called tracks.
seo_keywords:
- CSS
- practice equal grid columns
lesson_type: coding
hints:
- 'The supplied `display: grid` enables tracks. Put `grid-template-columns` on `.workshop-grid`.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

Registration, Set-up, and Clean-up need equal space on the shift board. The preceding lesson showed how a container defines tracks for its children. Use that same parent rule with these new cards.

Edit `.workshop-grid` in `style.css`. Card styling, the gap, and `display: grid` are supplied, as in the preceding lesson. The supplied `overflow-wrap: anywhere` lets Registration break onto another line when a column is narrow.

## Your Tasks

1. Give `.workshop-grid` three equal columns using `grid-template-columns: repeat(3, 1fr)`.

Run the starter. Grid is active, but without a column definition the cards still use a single column. After your change, all three cards should share one row. Submit to check their equal widths at two available sizes. Put the column declaration on `.workshop-grid`, which owns all three tracks, rather than on `.card`.
