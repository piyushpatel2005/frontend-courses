---
title: Gaps between grid tracks
slug: grid-gaps
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Separate rows and columns without adding space around the outside.
seo_title: Gaps between grid tracks | Introduction to CSS
seo_description: Separate rows and columns without adding space around the outside.
seo_keywords:
- CSS
- gaps between grid tracks
hints:
- Set `gap` on `.event-grid` instead of adding margins to its cards.
---

The `.event-grid` already has two equal columns. Its third card starts the next row. This lets you see both kinds of track spacing at once.

`gap: 1rem` sets both `row-gap` and `column-gap` to 1rem. It leaves space between the rows and between the columns. It does not add space around the outside of the grid or inside the cards. Use container padding or card padding for those jobs.

## Your Tasks

1. Set `.event-grid` to `gap: 1rem;`.

Add the declaration inside `.event-grid` in `style.css`. Run to compare the touching starter cards with the separated result: Map and Snacks should have a 1rem space between them, and First aid should begin 1rem below the first row. The grid does not gain an outside margin. Submit checks both relative gaps and their geometry.
