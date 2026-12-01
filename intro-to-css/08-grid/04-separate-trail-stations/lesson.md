---
title: Practice Grid row and column gaps
slug: separate-trail-stations
order: 4
language: css
summary: '`gap` creates space between grid tracks without adding margins to each card.'
seo_title: Practice Grid row and column gaps | Introduction to CSS
seo_description: '`gap` creates space between grid tracks without adding margins to
  each card.'
seo_keywords:
- CSS
- practice grid row and column gaps
lesson_type: coding
hints:
- '`gap: 1rem` sets both `row-gap` and `column-gap`.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

Water, Rest stop, and Finish are already in a two-column grid. They touch because the starter has no gap. Apply the preceding grid-gap technique without changing the parent’s track definition or adding card margins. This one declaration controls both directions.

## Your Tasks

1. In `style.css`, add `gap: 1rem` to `.event-grid`.

Run Preview. There should be a 1rem space between the first two cards and another between the two rows. The outside edges of the grid should stay in place. Submit checks both directions at two available widths and two root font sizes. A fixed pixel gap that matches only the default font size is not the same relative spacing.
