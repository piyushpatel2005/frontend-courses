---
title: A readable profile layout
slug: styled-resume
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Apply a width cap to a responsive profile template.
seo_title: A readable profile layout | Introduction to CSS
seo_description: Apply a width cap to a responsive profile template.
seo_keywords:
- CSS
- a readable profile layout
hints:
- Use `max-width`, not a fixed `width`, so the profile can still shrink.
---

A one-page profile should be easy to read both on a phone and at a desk. This supplied profile template combines typography and spacing from earlier lessons with the fluid sizing you just practiced.

The HTML supplies a name, role, selected work, skills, and availability. In `style.css`, `.maker-profile` has `max-width: 38rem` to limit line length on wide screens; its width can still shrink on a phone. `box-sizing: border-box` counts its padding inside that available width. The `h1` uses `clamp(2rem, 6vw, 4rem)` to let the name grow with the viewport while staying within legible limits. The role's uppercase treatment and the section's bottom border establish a simple hierarchy.

This is a new profile document rather than the previous table with new styles. Its content stays in a single column at every width; fluid type does not imply a column-layout breakpoint. At a 16px root size, the heading's `2rem` minimum is 32px and `4rem` maximum is 64px. Between those bounds, `6vw` follows the preview viewport's width, not the sheet's capped width.

## Your Tasks

1. Set `.maker-profile` to `max-width: 38rem;`.

Use **Run** to inspect your change, then **Submit** to check it.
