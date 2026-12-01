---
title: Wrapping flex lines
slug: wrapping-flex-items
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Allow a flex container to place items on another line when they do not fit.
seo_title: Wrapping flex lines | Introduction to CSS
seo_description: Allow a flex container to place items on another line when they do
  not fit.
seo_keywords:
- CSS
- wrapping flex lines
hints:
- Put `flex-wrap` on `.supply-row`, not on each `.card`.
---

Flexbox defaults to a single line, `nowrap`. `flex-wrap: wrap` lets the browser start another line when the items no longer fit.

```css
.row {
  display: flex;
  flex-wrap: wrap;
}
```

Wrapping belongs on the parent. It moves whole card boxes onto another flex line, rather than breaking words inside a card. Your cards have a supplied `9rem` width and a supplied rule preventing them from shrinking, so they visibly need another line in a narrow preview. The padding and gaps also consume room.

Add wrapping, Run, and narrow the preview. The cards keep their HTML order while moving to the next line. Item sizing is a separate decision. The following lessons introduce its controls one at a time.

## Your Tasks

1. Set `.supply-row` to `flex-wrap: wrap;`.

After adding the rule, compare a preview around 500px wide with one around 300px wide. The narrower view should use more lines. The cards keep their supplied size, so an extremely narrow preview can still be narrower than one card. Submit checks that the parent permits wrapping.
