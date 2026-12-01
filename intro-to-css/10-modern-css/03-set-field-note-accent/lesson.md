---
title: Practice custom properties and color transitions
slug: set-field-note-accent
order: 3
language: css
summary: Use reusable CSS values to give a field-note card a stable color system.
seo_title: Practice custom properties and color transitions | Introduction to CSS
seo_description: Use reusable CSS values to give a field-note card a stable color
  system.
seo_keywords:
- CSS
- practice custom properties and color transitions
lesson_type: coding
hints:
- "Define `--accent` on `:root`, then put the color transition on the normal `button` rule."
runtime: srcdoc
---

Review one named accent and a transition on this observation card. The starter already reads `var(--accent)` on its border and highlighted button, but that custom property is missing. Until you define it, those declarations cannot use the intended accent.

Work in `style.css`. The keyboard highlight, focus outline, and reduced-motion override are supplied. As in the preceding lessons, define the shared value on `:root`, then smooth the button's color change.

## Your Tasks

1. Define `--accent: #e76f51` on `:root`.
2. Add `transition: background-color 180ms ease` to the normal `button` rule.


Run and Submit after each task. Defining the accent should reveal the coral border even before the transition is added. Adding the transition should smooth the existing highlight in both directions. Reduced motion keeps the immediate highlight and the keyboard outline.
