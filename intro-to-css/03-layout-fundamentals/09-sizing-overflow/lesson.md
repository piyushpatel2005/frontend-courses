---
title: Scrollable overflow
slug: sizing-overflow
order: 9
language: css
runtime: srcdoc
lesson_type: coding
summary: Keep long text reachable inside a height-limited box.
seo_title: Scrollable overflow | Introduction to CSS
seo_description: Keep long text reachable inside a height-limited box.
seo_keywords:
- CSS
- scrollable overflow
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

One seed-swap note is much longer than the other. Instead of hiding its words or letting them spill onto the page, the supplied setup limits the card's height and lets readers scroll inside it.

`width: 14rem` gives `.card` a preferred width. `max-width: 100%` caps it at the containing row's width. `max-height: 7rem` limits height but does not force a short note to fill that height. A `rem` is relative to the root font size; this page uses the browser's default.

Your `overflow: auto` declaration allows scrolling when content does not fit. `visible`, the default, lets extra content paint outside the box. `hidden` clips it without offering a scrollbar, which is not what this reading task needs. The supplied Flexbox row arranges the cards; its rules come later. Its supplied alignment keeps the cards at their own heights while lining up their top edges.

![Illustrative short and long cards: one fits, while the height-limited long note scrolls inside its box.](notice-overflow.svg)

## Your Tasks

1. Set `.card` to `overflow: auto;`.

Use **Run** to inspect your change, then **Submit** to check it.
