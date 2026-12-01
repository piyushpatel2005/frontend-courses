---
title: Rounded corners
slug: border-radius
order: 11
language: css
runtime: srcdoc
lesson_type: coding
summary: Round all four corners without changing the border itself.
seo_title: Rounded corners | Introduction to CSS
seo_description: Round all four corners without changing the border itself.
seo_keywords:
- CSS
- rounded corners
hints:
- Use `border-radius` inside `.card`. End the declaration with `;`.
---

The border marks the edge. The `border-radius` property changes the shape of the corners. One value applies to all four corners.

```css
.card { border-radius: 8px; }
```

A value of `0` leaves square corners. `1rem` follows the root font size, so it is `16px` with a `16px` root. Rounding is visible on the background even without a border. It does not, by itself, clip an overflowing child image. Overflow gets its own lesson later.

The card's border is already supplied. Round the corners without changing the border width or color. To compare shapes, temporarily try `border-radius: 0` in Run, then restore the requested `1rem` before submitting.

## Your Tasks

1. In `style.css`, set `border-radius: 1rem;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
