---
title: Keyframe animations
slug: css-animation
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Attach a bounded keyframe sequence and explain its direction and iteration
  count.
seo_title: Keyframe animations | Introduction to CSS
seo_description: Attach a bounded keyframe sequence and explain its direction and
  iteration count.
seo_keywords:
- CSS
- keyframe animations
hints:
- "Attach the animation in the normal `.kite` rule above the supplied reduced-motion override."
---

Make the supplied kite symbol drift upward and back. Unlike a transition, which waits for a property to change, a keyframe animation can begin as soon as the page loads. The button is only a styled placeholder. It does not reserve a pass. The supplied diamond is decorative and hidden from assistive technology.

## Read the motion rules

`@keyframes drift` names a sequence. `from` is its starting state and `to` is its ending state. Here `transform: translateY(0)` starts in the original position, while `translateY(-14px)` paints the kite 14 pixels higher. A negative Y value moves upward. This does not rearrange the surrounding layout.

The `.kite` rule attaches the sequence with `animation: drift 2s ease-in-out 2 alternate`:

- `drift` names the keyframes.
- `2s` gives each trip a duration of two seconds.
- `ease-in-out` slows the beginning and end of each trip.
- `2` runs two iterations: one upward trip and one returning trip.
- `alternate` reverses every other trip, bringing the kite back down.

![The kite travels from its original position to 14 pixels higher, then returns on the alternate trip.](kite-animation.svg)

The button uses `transition: transform 160ms ease`. This smooths a transform change over 160 milliseconds. Hovering or keyboard-focusing the button applies `translateY(-2px)`. Leaving that state returns it to its original position.

The two trips finish after four seconds. For longer automatic motion alongside other content, give visitors a persistent pause/stop control. Reduced-motion support alone is not that control. The `infinite` keyword exists, but an endless decorative loop is not the default here.

## Respect less-motion settings

`@media (prefers-reduced-motion: reduce)` applies when the visitor requests less motion. Unlike a width query, it checks a preference. Inside it, `animation: none` stops the kite, and `transition: none` removes the button's interpolation. We also reset the highlighted button's `transform` to `none`: disabling a transition alone would still leave an instant position change. The focus outline remains visible.

## Your Tasks

1. In the normal `.kite` rule, add `animation: drift 2s ease-in-out 2 alternate;`.

Run to replay two trips: the diamond rises, then returns, and stops after four seconds. Hover or keyboard-focus the button to compare its short movement. Request reduced motion to check that both position changes stop while the focus outline remains. Submit checks the bounded animation settings and the supplied reduced-motion override.
