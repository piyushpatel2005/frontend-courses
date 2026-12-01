---
title: "Practice native disclosure states"
slug: style-directory-disclosure
order: 2
language: css
summary: Review closed, open, and keyboard-focus styles on a native disclosure.
seo_title: "Practice native disclosure states | Introduction to CSS"
seo_description: Review closed, open, and keyboard-focus styles on a native disclosure.
seo_keywords:
- CSS
- "practice native disclosure states"
lesson_type: coding
hints:
- Keep the stylesheet linked from the document head.
- Change one declaration at a time, then use Run Preview to inspect the result.
runtime: srcdoc
---

The supplied `details` and `summary` already toggle the directory. The links, positioning, and link-focus outlines are setup. Finish its closed/open presentation and the summary’s keyboard focus ring in `style.css`. The supplied colors keep the trigger text readable in either state. Leave the HTML unchanged.

Use the `open` attribute rather than a hover-only rule: the same native toggle then works with a pointer, touch, Enter, and Space. Put your base hiding rule before the open-state rule.

## Your Tasks

1. Set `.submenu` to `display: none` as the closed-state rule.
2. Set `.menu-item[open] .submenu` to `display: block` to reveal the expanded directory.
3. Set `.menu-trigger:focus-visible` to `outline: 3px solid #2563eb` so the native summary has a visible keyboard focus ring.

Run and Submit after each change. Open Stalls and Tab through Tea counter and Paper goods, then return to Stalls and press Space to close it. The open directory stays open when the pointer leaves. This is a disclosure, not an ARIA application menu. Escape-to-close would need additional behavior later in the vanilla-DOM course. Reach Stalls with Tab when checking its `:focus-visible` ring. Submit checks the authored state rules through the CSS cascade, not a native keyboard interaction.
