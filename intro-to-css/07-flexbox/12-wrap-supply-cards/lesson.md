---
title: Practice wrapping and flexible item sizes
slug: wrap-supply-cards
order: 12
language: css
summary: Combine parent line wrapping with flexible item growth, shrinkage, and basis.
seo_title: Practice wrapping and flexible item sizes | Introduction to CSS
seo_description: Combine parent line wrapping with flexible item growth, shrinkage, and basis.
seo_keywords:
- CSS
- practice wrapping and flexible item sizes
lesson_type: coding
hints:
- 'Use `flex: 1 1 9rem` on the items, not on the row.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

The preceding lessons separated wrapping from item sizing. Apply that pattern to Water, Batteries, and Bandages here. The starter supplies card padding and a gap, but no Flexbox layout. As in the preceding lesson, supplied border-box sizing includes padding in each basis. A zero minimum width and word wrapping let a narrow card keep its text visible.

You will edit both the parent `.supply-row` and its child `.card` rule in `style.css`. Wrapping belongs on the parent. Growing, shrinking, and the starting size belong on the items.

## Your Tasks

1. Set `.supply-row` to `display: flex`.
2. Set `.supply-row` to `flex-wrap: wrap`.
3. Set `.card` to `flex: 1 1 9rem` so every card can grow and shrink from a 9rem basis.

Run Preview and Submit after each step. Step 2 permits wrapping, but short labels may still fit until you add the basis in step 3. With all three steps complete, narrow the preview: cards should move to another line instead of being forced into one row. Each line then shares its own free space, so a final card alone on a line may be wider than the cards above it.
