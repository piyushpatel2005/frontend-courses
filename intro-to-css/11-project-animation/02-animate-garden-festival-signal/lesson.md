---
title: Apply Animation and Transition
slug: animate-garden-festival-signal
order: 2
language: css
summary: Review a bounded keyframe animation and a short button transition.
seo_title: Apply Animation and Transition | Introduction to CSS
seo_description: Review a bounded keyframe animation and a short button transition.
seo_keywords:
- CSS
- apply animation and transition
lesson_type: coding
hints:
- Keep the stylesheet linked from the document head.
- Change one declaration at a time, then use Run Preview to inspect the result.
runtime: srcdoc
---

Attach the drift animation to the supplied symbol, then smooth its button interaction. This is a self-contained review of animation and transition.

The starter supplies `@keyframes drift` and separate animation settings for duration, timing, two-iteration count, and direction. These longhand properties are the individual parts of the preceding `animation` shorthand. Only `animation-name` is missing. The button's hover/focus transform, focus outline, and complete reduced-motion override are also supplied.

Edit `style.css`, keeping your declarations in the normal rules above the reduced-motion query. A later override must remain able to stop the motion.

## Your Tasks

1. Add `animation-name: drift` to the normal `.kite` rule.
2. Add `transition: transform 160ms ease` to the normal `button` rule.

Run Preview after each task. First watch the diamond; then hover or Tab to the button. Submit to check your declarations. If reduced motion is enabled, the animation should stay off even when your answer is correct. Temporarily compare both preference settings if you can, then restore yours.
