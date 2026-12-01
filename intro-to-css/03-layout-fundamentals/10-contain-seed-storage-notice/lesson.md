---
title: "Practice preferred width and scrollable overflow"
slug: contain-seed-storage-notice
order: 10
language: css
lesson_type: coding
runtime: srcdoc
summary: Use a width, max-width, and overflow rule to make a component resilient.
seo_title: "Practice preferred width and scrollable overflow | Introduction to CSS"
seo_description: Use a width, max-width, and overflow rule to make a component resilient.
seo_keywords:
- CSS
- practice preferred width and scrollable overflow
hints:
- '`width` sets a preferred size. `max-width` can cap it.'
- Run Preview before submitting your tests.
---

The preceding lesson kept long text scrollable. This new storage notice has more words. Its card already has `box-sizing: border-box`, padding, and a `7rem` height limit. The wrapping row layout is supplied too. You do not need to edit Flexbox to solve this exercise. The first task chooses a preferred card width, the second lets it shrink to a narrower row, and the last makes long text scroll inside its height limit.

Add the missing settings to `.card` in `style.css`. Width chooses the preferred size. With a `16px` root font, `14rem` is `224px`. The `100%` max-width caps that box at its row's available width. Overflow decides what happens to content that exceeds the supplied height limit.

## Your Tasks

1. Set `.card`'s `width` to `14rem`.
2. Set `.card`'s `max-width` to `100%`.
3. Set `.card`'s `overflow` to `auto`.

## Test the cramped case

Run and Submit after each task. At the end, scroll the long card until you can read the last sentence. Narrow the preview to see both cards stay inside the row. The short card should not be forced to the maximum height.

Next you will keep a heading visible inside a scrolling panel, then choose the painting order of overlapping boxes. The layout quiz follows those two checkpoints. After that, you will return to selectors to target elements by their relationships and states.
