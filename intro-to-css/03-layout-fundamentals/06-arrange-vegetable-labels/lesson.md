---
title: Arrange the Vegetable Labels
slug: arrange-vegetable-labels
order: 6
language: css
lesson_type: coding
runtime: srcdoc
summary: Apply CSS display values to arrange compact labels, a full-width note, and
  hidden helper text.
seo_title: Arrange the Vegetable Labels | Introduction to CSS
seo_description: Apply CSS display values to arrange compact labels, a full-width
  note, and hidden helper text.
seo_keywords:
- CSS
- arrange the vegetable labels
hints:
- Use a separate rule for each class.
- '`display: none` removes the helper from the layout.'
---

The preceding lesson used paragraphs for its labels. This vegetable table uses spans for the labels and trading note, so they begin as inline content. Their visual styling is supplied; add only the display rules in `style.css`.

The two labels need their own boxes while sharing a row. The note needs a new line. Only the organizer helper should disappear.

## Your Tasks

1. Set `.tag` to `display: inline-block;`.
2. Set `.swap-note` to `display: block;`.
3. Set `.hidden-helper` to `display: none;`.

## Inspect the arrangement

Run after each task. At a wide enough preview size, both labels should sit side by side; the note should begin below them. After the last task the helper should occupy no space. Submit checks every label, not just the first one.
