---
title: Flex basis
slug: flex-basis
order: 8
language: css
runtime: srcdoc
lesson_type: coding
summary: Choose a flex item’s starting main-axis size before growth or shrinkage.
seo_title: Flex basis | Introduction to CSS
seo_description: Choose a flex item’s starting main-axis size before growth or shrinkage.
seo_keywords:
- CSS
- flex basis
hints:
- Set the starting size with `flex-basis` on `.card`. Keep the trailing `;`.
---

Wrapping chooses how many lines may exist. `flex-basis` gives each item a starting main-axis size for the flex sizing calculation.

```css
.card { flex-basis: 8rem; }
```

For a row, the main-axis size is width. For a column, it is height. A basis is not necessarily the final size: growth and shrinkage can change it. The supplied example disables both, so you can first see the basis on its own. With `box-sizing: border-box`, its padding is included in that size.

Put the declaration on `.card`, not `.row`, so it affects each flex item. Set the same basis on all three cards. If the preview is narrower than their combined sizes, this deliberately unwrapped demonstration can overflow.

## Your Tasks

1. In `style.css`, set `flex-basis: 9rem;` in the `.card` rule.

Run to compare the cards' starting widths. With a 16px root font, a 9rem basis is 144px, including the supplied padding. A larger root font makes that basis larger too. Submit checks the relative basis on every card, not a fixed-pixel lookalike.
