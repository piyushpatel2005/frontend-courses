---
title: "Practice generated content and color"
slug: add-book-quote-mark
order: 10
language: css
lesson_type: coding
runtime: srcdoc
summary: Use `::before` and `content` for a small decorative detail that belongs to
  CSS.
seo_title: "Practice generated content and color | Introduction to CSS"
seo_description: Use `::before` and `content` for a small decorative detail that belongs
  to CSS.
seo_keywords:
- CSS
- "practice generated content and color"
hints:
- Use `content` to create the `::before` piece, then set its `color`.
- Run Preview before submitting your tests.
---

Add a decorative opening quote to the featured reader note. The second card should stay plain. Both notes and their dark backgrounds are supplied. Write the pseudo-element rule in `style.css` at the first TODO, then add its color at the second.

The preceding lesson combined two familiar pieces: `:first-child` chooses the first card, and `::before` creates a piece before its text. Add the content first so there is a mark to inspect, then give that piece its own color.

## Your Tasks

1. Add `.card:first-child::before` with `content: "“"` to place an opening quote before the first note.
2. In that same rule, set `color: #fbbf24` to distinguish the quote from the note text.

Run after task 1: a quote should appear in the inherited light text color. After task 2, it should be gold. Submit to check each change. You may keep content and color in one rule or use a later rule with the same selector. Both declarations affect the same generated piece. Leave the note text in HTML because the quote is only decoration.
