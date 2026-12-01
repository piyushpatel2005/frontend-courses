---
title: Practice bounded animation and button transitions
slug: animate-garden-festival-signal
order: 2
language: css
summary: Review a bounded keyframe animation and a short button transition.
seo_title: Practice bounded animation and button transitions | Introduction to CSS
seo_description: Review a bounded keyframe animation and a short button transition.
seo_keywords:
- CSS
- practice bounded animation and button transitions
lesson_type: coding
hints:
- "Use `animation-name` to attach the supplied keyframes. Add the transition to the normal `button` rule."
runtime: srcdoc
---

Attach the drift animation to the supplied symbol, then smooth its button interaction. This is a self-contained review of animation and transition. The supplied diamond is decorative, so it is hidden from assistive technology.

The starter supplies `@keyframes drift` and separate animation settings for duration, timing, two-iteration count, and direction. These longhand properties are the individual parts of the preceding `animation` shorthand. Only `animation-name` is missing. The button's hover/focus transform, focus outline, and complete reduced-motion override are also supplied.

Edit `style.css`, keeping your declarations in the normal rules above the reduced-motion query. A later override must remain able to stop the motion.

## Your Tasks

1. Add `animation-name: drift` to the normal `.kite` rule.
2. Add `transition: transform 160ms ease` to the normal `button` rule.


After task 1 the diamond should make its two supplied trips. After task 2 the button should move smoothly on hover and keyboard focus. Reduced motion disables the animation, interpolation, and highlighted position change, but keeps the focus outline. Submit after each task to check the independent settings.
