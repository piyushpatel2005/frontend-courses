---
title: Separate the Trail Station Cards
slug: separate-trail-stations
order: 4
language: css
summary: '`gap` creates space between grid tracks without adding margins to each card.'
seo_title: Separate the Trail Station Cards | Introduction to CSS
seo_description: '`gap` creates space between grid tracks without adding margins to
  each card.'
seo_keywords:
- CSS
- separate the trail station cards
lesson_type: coding
hints:
- '`gap: 1rem` sets both `row-gap` and `column-gap`.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

Water, Rest stop, and Finish are already in a two-column grid. They touch because the starter has no gap. Apply the preceding grid-gap technique without changing the track definition or adding card margins.

## Your Tasks

1. In `style.css`, add `gap: 1rem` to `.event-grid`.

Run Preview. There should be a 1rem space between the first two cards and another between the two rows. The outside edges of the grid should stay in place. Submit to check both directions.
