---
title: Sticky Scroll Headings
slug: sticky-scroll-headings
order: 11
language: css
runtime: srcdoc
lesson_type: coding
summary: Keep a heading visible inside a scrolling panel and explain its local stacking
  order.
seo_title: Sticky Scroll Headings | Introduction to CSS
seo_description: Keep a heading visible inside a scrolling panel and explain its local
  stacking order.
seo_keywords:
- CSS
- sticky scroll headings
hints:
- '`position: sticky` keeps the heading in normal flow; add it to `.scroll-heading`.'
- 'Set `top: 0` on the heading, not on `.scroll-panel`; the panel already supplies `overflow: auto`.'
---

The previous cards kept long text reachable through scrolling. This guide has several paragraphs inside one scrolling panel. Its heading should stay visible as those paragraphs pass beneath it.

`position: sticky` keeps the heading in normal flow, then offsets it when scrolling would carry it past a chosen edge. `top: 0` sets that edge at the top of this scrollport. Unlike an absolute pin, the sticky heading still reserves its original space. It also stays bounded by its containing block; it cannot follow you indefinitely after that block ends.

The supplied panel has a fixed demonstration height and `overflow: auto`, so it owns the scrolling. Sticky positioning uses the nearest ancestor scrollport. An unexpected overflow rule on an ancestor can therefore change where sticking happens. There must be enough content to scroll and enough room for the sticky box to move.

The supplied `z-index: 1` and solid background let the heading paint above the passing paragraphs. Those are setup here; your task is to make the heading stick. Stacking order gets a separate checkpoint next.

## Your Tasks

1. Set `.scroll-heading` to `position: sticky`.
2. Set `.scroll-heading` to `top: 0`.

Edit `style.css`, Run, and scroll inside the bordered panel rather than the whole lesson. With both changes, the heading stays at the panel’s top while the later paragraphs move underneath. Tab to the supplied scroll region and use the arrow keys as a second way to read it. Submit checks the declarations separately; scrolling is your visual check.
