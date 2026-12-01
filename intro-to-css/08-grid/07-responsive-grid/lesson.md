---
title: Viewport media queries
slug: responsive-grid
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Change grid columns only when the preview viewport meets a width condition.
seo_title: Viewport media queries | Introduction to CSS
seo_description: Change grid columns only when the preview viewport meets a width
  condition.
seo_keywords:
- CSS
- viewport media queries
hints:
- 'Put `grid-template-columns: 1fr` inside the `@media` block, not in the base rule.'
---

Three columns fit a wide board, but each card gets cramped in a narrow preview. A **media query** applies a set of CSS rules only when a condition is true. This example checks the viewport, the area where the page is displayed. In this course, that is the preview frame's width, not necessarily the whole browser window.

The ordinary `.responsive-grid` rule defines three columns. Later in `style.css`, this rule replaces that column definition when the viewport is at most 36rem wide:

```css
@media (max-width: 36rem) {
  .responsive-grid {
    grid-template-columns: 1fr;
  }
}
```

The outer braces enclose the conditional rules. The inner braces enclose the declarations for `.responsive-grid`. `max-width` includes the boundary itself. In a media query, `rem` uses the browser's initial font size, usually 16px, so 36rem is normally 576px. Changing the page's root font size does not change this query's threshold.

Both rules target the same class. On a narrow viewport both apply, and the later column declaration wins. Above the threshold, the media query no longer applies, leaving three columns. The display and gap declarations keep working at both sizes.

## Your Tasks

1. Inside `@media (max-width: 36rem)`, set `.responsive-grid` to `grid-template-columns: 1fr;`.

Run at narrow and wide preview widths. With the usual initial font size, 576px should show one column and 577px should show three. Resizing only `.responsive-grid` does not change whether the media query matches.

Submit checks your 36rem rule and the layouts with that rule turned on and off. It does not resize its tiny test preview. Use Run at both preview widths to see the actual switch from one column to three. Keep the supplied single media query for this exercise.
