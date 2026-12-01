---
title: "Practice display and hidden boxes"
slug: arrange-vegetable-labels
order: 6
language: css
lesson_type: coding
runtime: srcdoc
summary: Apply CSS display values to arrange compact labels, a full-width note, and
  hidden helper text.
seo_title: "Practice display and hidden boxes | Introduction to CSS"
seo_description: Apply CSS display values to arrange compact labels, a full-width
  note, and hidden helper text.
seo_keywords:
- CSS
- practice display and hidden boxes
hints:
- Use a separate rule for each class.
- '`display: none` removes the helper from the layout.'
---

The preceding lesson used paragraphs for its labels. This vegetable table uses spans for the labels and trading note, so they begin as inline content. Their visual styling is supplied. Add only the display rules in `style.css`.

The two labels need their own boxes while sharing a row. The note needs a new line. Only the organizer helper should disappear.

## Your Tasks

1. Set `.tag` to `display: inline-block;`.
2. Set `.swap-note` to `display: block;`.
3. Set `.hidden-helper` to `display: none;`.

## Inspect the arrangement

Run after each task. At a wide enough preview size, both labels should sit side by side. The note should begin below them. If the preview is too narrow for both labels, one may wrap onto the next line. That does not undo its inline-block display. After the last task the helper should occupy no space, and the visible trading note must remain. Submit checks every label, not just the first one.
