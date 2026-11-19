---
title: "Directory Cards And Selection"
slug: directory-cards-and-selection
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: 'Select one tool card while supplied detail updates show its current data.'
seo_title: Read selectable cards and detail updates | DOM Manipulation with JavaScript
seo_description: Practice exclusive DOM card selection with classList while a delegated listener reads data attributes into a detail panel.
seo_keywords:
- JavaScript DOM manipulation
- DOM card selection demo
- browser DOM project
hints:
- 'Remove `selected` from every row in `tools`, then add it to the clicked `item`.'
---

A tool-lending shelf lets visitors inspect one tool at a time. Use this smaller selection practice before building the community directory. Its tools and loan notes keep the example separate from the directory's names and skills.

## Follow the click

Open all three tabs, then run the preview. The static `<li>` elements carry `data-tool` and `data-note`; each has a native button. The listener on `#tools` uses `closest("button")` to identify a click, finds that button’s card, removes the old `selected` class, and uses `textContent` to update the detail area. CSS makes the selected border visible. The event’s target can be a descendant of a button, so the containment check keeps clicks inside this list.

The delegated lookup and detail updates are supplied. Only the exclusive highlight is missing. Clearing the previous highlight and setting the current one are two parts of one selection change; adding a class without clearing the old choice would leave two selected cards.

![Selected card data supplies the detail panel](card-selection-data-flow.svg)

This is the completed selection of Hand saw. Both detail values come from that card, while its button keeps focus.

## Your Tasks

1. In the supplied click callback in `script.js`, remove `selected` from all tool cards and then add it only to the clicked `item`.

Run and select the saw, then the drill, then the saw again. The tool name in the details and the outlined card should agree. Clicking a heading rather than an Inspect button should not select anything. Submit checks repeated switches while preserving other classes. The following exercise transfers this pattern to people and skills.

The `dataset` property reads a `data-` attribute as a string: `data-tool` becomes `item.dataset.tool`. The button remains focused after a selection; only the details and selected border change.
