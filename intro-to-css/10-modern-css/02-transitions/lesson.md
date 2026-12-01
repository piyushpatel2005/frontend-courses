---
title: Transitions between states
slug: transitions
order: 2
language: css
runtime: srcdoc
lesson_type: coding
summary: Smooth a color change with a named property, duration, and easing function.
seo_title: Transitions between states | Introduction to CSS
seo_description: Smooth a color change with a named property, duration, and easing
  function.
seo_keywords:
- CSS
- transitions between states
hints:
- "Keep the declaration in the normal `button` rule so it also applies when the highlighted state ends."
---

A state rule chooses a new value. A **transition** controls how the browser moves between the old and new values.

```css
button { transition: background-color 200ms ease; }
```

The three parts are the property to animate, a duration in milliseconds, and an easing function. `ease` varies the pace during the change. `linear` keeps a constant pace. Put the transition on the normal rule so both entering and leaving a state are smooth. Avoid `transition: all` when only one property should change.

Your supplied button changes color on hover and keyboard focus. Add its transition, then compare entering and leaving those states. The supplied `prefers-reduced-motion: reduce` query disables interpolation when the visitor requests less motion. Keep your declaration before that override. The color change and focus ring remain available without animation.

## Your Tasks

1. In the normal `button` rule, add `transition: background-color 180ms ease;`.

Run and move onto and off the button, then reach it with Tab. Its color should change smoothly in both directions. With reduced motion requested, the colors and focus outline remain, but interpolation is off. Submit checks the normal transition and preserves that override.
