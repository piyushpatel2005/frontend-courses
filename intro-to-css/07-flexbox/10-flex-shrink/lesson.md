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
- Override the supplied shrink factor of `0` with `1` on `.card`.
---

A line can have too little room instead of spare room. `flex-shrink` controls whether an item can give up space. `0` prevents shrinkage. `1` allows it. Shrink distribution also depends on the starting basis, so equal factors alone do not guarantee equal final sizes.

```css
.card { flex-shrink: 1; }
```

A flex item's automatic minimum can stop it shrinking past its content. The supplied `min-width: 0` and `overflow-wrap: anywhere` let both the box and its words shrink without hiding text. The fixed demonstration row is narrower than the three starting sizes. Add `flex-shrink: 1` at the marked site to override the supplied `0` and make the cards fit.

## Your Tasks

1. In `style.css`, set `flex-shrink: 1;` in the `.card` rule.

Run the starter: the three starting sizes extend beyond the fixed row. After your edit, all three card boxes should fit its 320px width. This demonstration changes item sizes, not the row's width. Submit checks the shrink factor and fitting layout at two widths smaller than the combined bases.
