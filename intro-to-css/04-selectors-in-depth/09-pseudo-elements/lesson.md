---
title: Generated pseudo-elements
slug: pseudo-elements
order: 9
language: css
runtime: srcdoc
lesson_type: coding
summary: Create a decorative piece with before and content while keeping essential
  text in HTML.
seo_title: Generated pseudo-elements | Introduction to CSS
seo_description: Create a decorative piece with before and content while keeping essential
  text in HTML.
seo_keywords:
- CSS
- generated pseudo-elements
hints:
- '`::before` needs `content` to generate its decorative piece.'
---

CSS can add a decorative opening quote to a reader note. The note itself stays in `index.html`. The decoration comes from CSS.

A **pseudo-class** such as `:first-child` chooses an existing element by a condition. A **pseudo-element** such as `::before` lets you style a piece associated with that element. Notice the two colons.

![The first-child condition selects the first card, then before adds a decorative piece before that card's text.](pseudo-element-pieces.svg)

The figure repeats illustrative note text to isolate the generated quote. Your two supplied notes have different text. Only the first gets the decoration.

Read `.card:first-child::before` in parts: find a card that is its parent's first element child, then style the generated piece before its content. `content: "“"` supplies the opening quote. Without `content`, this `::before` decoration is not generated. The quoted character is a CSS string. Keep the quotes around it so the browser treats it as text. Its `color` styles the quote, not the whole card. After your change, a large gold opening quote should appear before the first note. The second note should remain plain, and neither note needs an extra HTML element.

Keep essential words, labels, and instructions in HTML. Generated content is not a dependable substitute for accessible text, and a decorative quote should not carry information that the note needs to make sense.

## Your Tasks

1. In `.card:first-child::before`, add `content: "“";`.

Use **Run** to inspect your change, then **Submit** to check it.
