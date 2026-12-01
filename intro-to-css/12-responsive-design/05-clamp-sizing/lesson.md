---
title: Bounded fluid sizing with clamp
slug: clamp-sizing
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Keep viewport-based spacing between a minimum and maximum.
seo_title: Bounded fluid sizing with clamp | Introduction to CSS
seo_description: Keep viewport-based spacing between a minimum and maximum.
seo_keywords:
- CSS
- bounded fluid sizing with clamp
hints:
- "Apply the same clamp value to all four padding sides of `.card`."
---

`clamp(minimum, preferred, maximum)` follows a preferred value while keeping it within two bounds.

```css
.card { padding: clamp(1rem, 3vw, 2rem); }
```

`vw` follows the viewport: `1vw` is one hundredth of its width. In this course, that is the preview frame. `rem` follows the root font size. Between the bounds, spacing changes with the viewport. Below or above them, it stays at the nearest limit.

Use one clamped padding value for all four sides. Compare narrow and wide previews. This changes inner spacing, not the grid's track count or the card's outer margin.

## Your Tasks

1. In `style.css`, set `padding: clamp(.75rem, 2vw, 1.5rem);` in the `.card` rule.

Run at several preview widths, including a middle width where the preferred value lies between the bounds. The inner space should grow smoothly, then stop at the minimum or maximum. Submit checks the taught clamp expression and all four computed padding sides in its current viewport. Use Run to compare the actual different viewports.
