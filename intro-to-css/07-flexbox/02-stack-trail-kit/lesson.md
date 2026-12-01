---
title: Practice flex-direction columns
slug: stack-trail-kit
order: 2
language: css
summary: Turn a supplied flex row into a top-to-bottom column of kit cards.
seo_title: Practice flex-direction columns | Introduction to CSS
seo_description: Turn a supplied flex row into a top-to-bottom column of kit cards.
seo_keywords:
- CSS
- practice flex-direction columns
lesson_type: coding
hints:
- 'Keep the supplied `display: flex` on `.kit-row`, the parent.'
- Replace `row` with `column` in its `flex-direction` declaration.
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

The preceding lesson made a flex container with `display: flex`. That declaration is already supplied here. The new cards—Water, Torch, and Whistle—start in a row. Turn their main axis downward to arrange them vertically using Flexbox. In this column, the cross axis runs left to right across the page.

Edit `.kit-row` in `style.css`. Keep its supplied `display: flex`, gap, and card styling. Replace the existing `flex-direction: row` value rather than removing flex layout: ordinary block cards can look stacked too, but they are not flex items.

## Your Tasks

1. In `style.css`, replace `.kit-row`'s `flex-direction: row` with `flex-direction: column` so its flex items stack from top to bottom.

Use **Run** to compare the starting row with your column, then **Submit** to check the active flex layout and the cards' top-to-bottom order.
