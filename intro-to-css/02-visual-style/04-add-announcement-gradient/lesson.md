---
title: "Practice layered gradient backgrounds"
slug: add-announcement-gradient
order: 4
language: css
summary: Create a layered CSS background with a fallback color and diagonal gradient.
seo_title: "Practice layered gradient backgrounds | Introduction to CSS"
seo_description: Create a layered CSS background with a fallback color and diagonal
  gradient.
seo_keywords:
- CSS
- practice layered gradient backgrounds
lesson_type: coding
hints:
- Put the gradient in `background-image`, not `color`.
- A gradient needs its angle followed by its color stops.
runtime: srcdoc
---

The preceding gradient blended violet into pink. Apply that background to this smaller announcement. Its spacing and the dark backing behind its text are supplied. Add the missing declarations in `style.css`.

The solid color is a fallback beneath the gradient. Adding the opaque gradient will cover that fallback rather than remove it. You can temporarily disable the `background-image` declaration in Run to reveal the solid color again, then restore it before submitting.

## Your Tasks

1. Set `.announcement` to a `#7c3aed` background color.
2. Set `.announcement`'s `background-image` to `linear-gradient(135deg, #7c3aed, #ec4899)`.
3. Set `.announcement` text color to `white`.

## Inspect both layers

Run after the first task to see solid violet, then after the second to see the diagonal blend. After the third, the message should be white against its supplied dark backing. Submit checks each declaration, including the fallback that is no longer visible.
