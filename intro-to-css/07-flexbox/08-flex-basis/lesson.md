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
- Use `flex-basis` inside `.card`; end the declaration with `;`.
---

Wrapping chooses how many lines may exist. `flex-basis` gives each item a starting main-axis size for the flex sizing calculation.

```css
.card { flex-basis: 8rem; }
```

For a row, the main-axis size is width; for a column, it is height. A basis is not necessarily the final size: growth and shrinkage can change it. The supplied example disables both, so you can first see the basis on its own. With `box-sizing: border-box`, its padding is included in that size.

Set the same basis on all three cards. If the preview is narrower than their combined sizes, this deliberately unwrapped demonstration can overflow.

## Your Tasks

1. In `style.css`, set `flex-basis: 9rem;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
