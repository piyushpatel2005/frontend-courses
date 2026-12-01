---
title: Minimum and maximum grid tracks
slug: minmax-tracks
order: 6
language: css
runtime: srcdoc
lesson_type: coding
summary: Allow equal grid tracks to shrink below their automatic content minimum.
seo_title: Minimum and maximum grid tracks | Introduction to CSS
seo_description: Allow equal grid tracks to shrink below their automatic content minimum.
seo_keywords:
- CSS
- minimum and maximum grid tracks
hints:
- "Put the two-track definition on `.supplies`, not on each article."
---

A bare `1fr` track has an automatic minimum. A long unbroken label can stop it from becoming as narrow as an equal share would suggest. `minmax()` gives a Grid track explicit lower and upper bounds.

```css
.grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
```

The `0` lower bound lets each track shrink below its automatic content minimum. The `1fr` upper value still shares available space. This function is for Grid tracks, not ordinary `width`. Shrinking a track does not automatically wrap its text. Your supplied `overflow-wrap: anywhere` keeps long labels readable inside the smaller tracks.

Use two shrinkable equal tracks on the supplied grid. The following feature-query lesson will reuse this definition rather than introduce another sizing mechanism.

## Your Tasks

1. In `style.css`, set `grid-template-columns: repeat(2, minmax(0, 1fr));` in the `.supplies` rule.

Run to change the two supply stations from one column to two equal tracks. Narrow the preview and inspect the long unbroken label: its supplied wrapping rule should keep it readable within the smaller track. Submit checks the taught definition and effective layout at several available widths.
