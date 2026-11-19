---
title: "Mark a Date and Search Match"
slug: "mark-a-date-and-search-match"
order: 5
language: "html"
lesson_type: "coding"
summary: "Add a machine-readable date and a context-specific highlight to a community notice."
seo_title: "Mark a Date and Search Match | Introduction to HTML"
seo_description: "Mark an event date with time and a search match with mark in an HTML notice."
seo_keywords: ["HTML time practice", "HTML mark practice", "datetime"]
runtime: "srcdoc"
---

The `time` element gives a date a structured value. Another inline element, `<mark>`, identifies text that is relevant in the current context, such as a search match.

```html
<p>Result for “plants”: Indoor <mark>plants</mark> need suitable light.</p>
```

Use `strong` for importance and `mark` for contextual relevance. Do not wrap a whole sentence when only one word matches. A highlighted word is not a replacement for a meaningful heading or clear sentence.

The diagram compares the two relationships. Its dates and search word are sample data, not this exercise's answer. The highlighted `seeds` matches the search context; unlike `strong`, `mark` does not declare importance.

![A date has a readable label and machine-readable value; a mark identifies a search match.](date-and-highlight.svg)

## Exercise

Edit `index.html`. This page transfers the date pattern and adds a search highlight.

1. Wrap `May 8, 2027` in `<time datetime="2027-05-08">` in the first paragraph.
2. In the second paragraph, wrap only the word `books` in `Bring your favorite books to share.` with `<mark>`. Leave the query label and surrounding sentence unchanged.

Run after each edit, then Submit. The date should still look ordinary; the matching word should be highlighted.
