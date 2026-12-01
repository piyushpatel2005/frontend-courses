---
title: "Practice font families and text spacing"
slug: set-closing-note-typography
order: 9
language: css
summary: Review font family, line height, and letter spacing on a reading note.
seo_title: "Practice font families and text spacing | Introduction to CSS"
seo_description: Review font family, line height, and letter spacing on a reading
  note.
seo_keywords:
- CSS
- practice font families and text spacing
lesson_type: coding
hints:
- Add the font family to `body` so the note inherits it.
- Target `.note p` for the paragraph line height.
runtime: srcdoc
---

Combine the three typography controls you practiced separately on this reading note. The starter supplies the card and its colors. Edit `style.css` to choose the body font, paragraph line height, and heading letter spacing.

The space in `.note p` selects every paragraph inside the note, including its short label. That selector is already written at the second TODO, so you only need to add its declaration. You will write selectors like this yourself in the selectors module. The label keeps its supplied Arial font but should receive your line height.

## Your Tasks

1. Set `body`'s `font-family` to `Georgia, serif`.
2. Set `.note p`'s `line-height` to `1.7`.
3. Set `h1`'s `letter-spacing` to `0.04em`.

## Read the result

Run after each change. Look for the longer message's serif letters, more space between its lines, and a little extra space between heading characters. Submit to check the settings. A font-family fallback is part of the first task, even on a computer that has Georgia.
