---
title: Set the Field Note Accent
slug: set-field-note-accent
order: 3
language: css
summary: Use reusable CSS values to give a field-note card a stable color system.
seo_title: Set the Field Note Accent | Introduction to CSS
seo_description: Use reusable CSS values to give a field-note card a stable color
  system.
seo_keywords:
- CSS
- set the field note accent
lesson_type: coding
hints:
- Keep the stylesheet linked from the document head.
- Change one declaration at a time, then use Run Preview to inspect the result.
runtime: srcdoc
---

Review one named accent and a transition on this observation card. The starter already reads `var(--accent)` on its border and highlighted button, but that custom property is missing. Until you define it, those declarations cannot use the intended accent.

Work in `style.css`. The keyboard highlight, focus outline, and reduced-motion override are supplied. As in the preceding lessons, define the shared value on `:root`, then smooth the button's color change.

## Your Tasks

1. Define `--accent: #e76f51` on `:root`.
2. Add `transition: background-color 180ms ease` to the normal `button` rule.

Run Preview after each edit. First inspect the border color; then hover or Tab to the button to inspect the color change. Submit to check the two declarations. With reduced motion enabled, the color still changes, but it changes immediately.
