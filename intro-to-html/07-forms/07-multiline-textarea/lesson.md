---
title: "Multiline text with textarea"
slug: "multiline-textarea"
order: 7
language: "html"
summary: "Add a labeled multiline text control with a visible row count."
seo_title: "Multiline text with textarea | Introduction to HTML"
seo_description: "Add a labeled multiline text control with a visible row count."
seo_keywords: ["HTML", "multiline text with textarea", "HTML practice"]
lesson_type: "coding"
runtime: "srcdoc"
---

A text input holds one line. Use `<textarea>` for an answer that may contain several lines.

```html
<label for="reading-notes">Reading notes</label>
<textarea id="reading-notes" name="notes" rows="3"></textarea>
```

Unlike an input, a textarea needs a closing tag. Initial text goes between its tags, not in a `value` attribute. `rows` sets the visible height; it does not limit how much someone may type. Its label and submission name follow the same rules as an input.

## Exercise

Edit `index.html` after the supplied label.

1. Add an initially empty `<textarea>` with `id="message"`, `name="message"`, and `rows="4"`.

Run and type two lines to try it, then Submit to check the authored control. This practice does not send the text anywhere.
