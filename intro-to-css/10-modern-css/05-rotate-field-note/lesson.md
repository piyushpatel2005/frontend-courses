---
title: Practice rotation and transform origins
slug: rotate-field-note
order: 5
language: css
lesson_type: coding
runtime: srcdoc
summary: Apply a rotation and choose its left-edge pivot without moving neighboring
  content.
seo_title: Practice rotation and transform origins | Introduction to CSS
seo_description: Apply a rotation and choose its left-edge pivot without moving neighboring
  content.
seo_keywords:
- CSS
- practice rotation and transform origins
hints:
- "Use `transform` for the angle and `transform-origin` for the pivot. Both belong on `.tilted`."
---

Tilt the pinned creek-walk note without moving the adjacent oak survey. The preceding lesson showed how `rotate()` changes the painted card and how `transform-origin` chooses its pivot.

The HTML and CSS already supply two cards and their Flexbox row. Add the missing declarations inside `.tilted` in `style.css`.

## Your Tasks

1. Set `.tilted` to `transform: rotate(-3deg)`.
2. Set `.tilted` to `transform-origin: left center`.


After task 1, Pinned: creek walk rotates around its center. After task 2, it uses the middle of its left edge. Submit after each change. Compare the unchanged Oak survey card rather than expecting the rotated card’s outer rectangle to stay the same.
