---
title: Cross-axis alignment
slug: cross-axis
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Align differently sized flex items by their cross-axis centers.
seo_title: Cross-axis alignment | Introduction to CSS
seo_description: Align differently sized flex items by their cross-axis centers.
seo_keywords:
- CSS
- cross-axis alignment
hints:
- Center the boxes with `align-items` on `.briefing-row`, not with text alignment.
---

The weather card has extra top and bottom padding, so it is taller than its neighbors. In `style.css`, `.card:nth-child(2)` selects that second card. The `padding-block` declaration sets its top and bottom padding in this page's writing direction.

The `.briefing-row` is a flex row. Its main axis runs horizontally, so its cross axis runs vertically. `align-items: center` centers each card within the flex line, giving their vertical midpoints the same height. It aligns the boxes, not the text inside them. `justify-content: center` would move the group horizontally in this row, so it would not solve this vertical alignment problem.

The supplied `overflow-wrap: anywhere` lets long words break when the preview is narrow, so the cards can shrink without pushing the whole page sideways.

The pale green row has `min-height: 10rem`, leaving room above and below the cards. Without extra room, a change in alignment can be hard to see. The default alignment would stretch auto-height cards across the line instead.

## Your Tasks

1. Set `.briefing-row` to `align-items: center;`.

Run the starter first: its cards stretch through the green row. After your change, Trail status and Departure time should be shorter than Weather forecast, but all three boxes should share a vertical midpoint. Submit checks `align-items` on their parent.
