---
title: Linear background gradients
slug: background-layer
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Generate a smooth background-image from two colors and a direction.
seo_title: Linear background gradients | Introduction to CSS
seo_description: Generate a smooth background-image from two colors and a direction.
seo_keywords:
- CSS
- linear background gradients
hints:
- Use `background-image` inside `.hero`. End the declaration with `;`.
---

A solid background uses one color. A **gradient** blends colors across a surface, and CSS can generate it without an image file.

```css
.panel {
  background-color: navy;
  background-image: linear-gradient(90deg, navy, purple);
}
```

`background-image` paints above `background-color`. The opaque gradient covers the solid fallback. Removing the image reveals that fallback. In `linear-gradient()`, the angle sets the direction and the remaining comma-separated values are color stops. An angle of `90deg` blends left to right. An angle of `135deg` points toward the lower right.

Your panel's sizing, spacing, and dark text backing are supplied. Add only the background image. The finished panel should blend violet near the upper left toward pink near the lower right. Notice that the text remains readable where the gradient is lightest.

## Your Tasks

1. In `style.css`, set `background-image: linear-gradient(135deg, #7c3aed, #ec4899);` in the `.hero` rule.

Use **Run** to inspect your change, then **Submit** to check it.
