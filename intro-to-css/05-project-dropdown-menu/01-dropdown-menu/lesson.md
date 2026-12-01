---
title: Style a native disclosure
slug: dropdown-menu
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Apply an attribute selector to the native open state of a details element.
seo_title: Style a native disclosure | Introduction to CSS
seo_description: Apply an attribute selector to the native open state of a details
  element.
seo_keywords:
- CSS
- style a native disclosure
hints:
- '`[open]` matches the presence of the boolean attribute. `open="false"` still means
  open.'
---

The directory has two stall links inside a native `details` element. Its `summary`, Stalls, is the control that opens and closes it. HTML already supplies the toggle behavior: click or tap the summary, or focus it and press Enter or Space. CSS only changes the presentation. The summary has a supplied light text color and its own blue background so Stalls remains readable before you add the open-state rule.

`.menu-item[open] .submenu` uses the attribute selector you learned earlier. The browser adds the boolean `open` attribute when `details` expands and removes it when it closes. There is no `open="false"` state: the attribute’s presence means open.

The base `.submenu` rule uses `display: none`. Your more specific open-state rule changes it to `block`. The links remain in the HTML in either state. The parent’s relative positioning anchors its absolute submenu, and `top: 100%` places it below the summary. A small `z-index` keeps the panel above the content that follows. This remains ordinary site navigation, not an ARIA menu with application-style arrow-key behavior.

![A native summary toggles details between a closed panel and an open group of links.](menu-interaction-states.svg)


The starter hides the submenu even when the disclosure is open. After adding the missing open-state declaration, open Stalls with a click or with Enter or Space while its summary has focus. Tab through the links, then return to the summary and close it. The native disclosure stays open when the pointer leaves. Escape-to-close is not supplied.

## Your Tasks

1. In `.menu-item[open] .submenu`, add `display: block;` to reveal the expanded links.

Use **Run** to inspect your change, then **Submit** to check it.
