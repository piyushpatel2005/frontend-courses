---
title: Shrinking flex items
slug: flex-shrink
order: 10
language: css
runtime: srcdoc
lesson_type: coding
summary: Allow items to give up main-axis space when their line is too small.
seo_title: Shrinking flex items | Introduction to CSS
seo_description: Allow items to give up main-axis space when their line is too small.
seo_keywords:
- CSS
- shrinking flex items
hints:
- Use `flex-shrink` inside `.card`; end the declaration with `;`.
---

A line can have too little room instead of spare room. `flex-shrink` controls whether an item can give up space. `0` prevents shrinkage; `1` allows it. Shrink distribution also depends on the starting basis, so equal factors alone do not guarantee equal final sizes.

```css
.card { flex-shrink: 1; }
```

A flex item's automatic minimum can stop it shrinking past its content. The supplied `min-width: 0` and `overflow-wrap: anywhere` let both the box and its words shrink without hiding text. The fixed demonstration row is narrower than the three starting sizes. Add `flex-shrink: 1` at the marked site to override the supplied `0` and make the cards fit.

## Your Tasks

1. In `style.css`, set `flex-shrink: 1;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
