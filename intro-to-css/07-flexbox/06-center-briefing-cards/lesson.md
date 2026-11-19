---
title: Center the Briefing Cards
slug: center-briefing-cards
order: 6
language: css
summary: '`align-items` aligns items across the cross axis.'
seo_title: Center the Briefing Cards | Introduction to CSS
seo_description: '`align-items` aligns items across the cross axis.'
seo_keywords:
- CSS
- center the briefing cards
lesson_type: coding
hints:
- '`align-items` works across the axis chosen by `flex-direction`.'
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

This briefing lists the Meeting point, Route notes, and Return time. Like the preceding example, its middle card has extra vertical padding. The pale background marks the space available for alignment.

The starter already supplies `display: flex`, which you practiced earlier. Edit `.briefing-row` in `style.css`. Leave the supplied height and card padding in place so you can see the difference between stretching and centering.

## Your Tasks

1. Set `.briefing-row` to `align-items: center`.

Run the starter: the cards share a row and stretch to the line's height. After your change, the cards keep their different heights but share a vertical center. Submit to check their alignment.
