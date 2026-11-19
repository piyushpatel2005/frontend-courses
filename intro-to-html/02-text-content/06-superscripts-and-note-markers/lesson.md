---
title: "Superscripts and note markers"
slug: "superscripts-and-note-markers"
order: 6
language: "html"
lesson_type: "coding"
summary: "Raise an exponent and a note marker with superscript markup."
seo_title: "Superscripts and note markers | Introduction to HTML"
seo_description: "Raise an exponent and a note marker with superscript markup."
seo_keywords: ["HTML", "superscripts and note markers", "HTML practice"]
runtime: "srcdoc"
---

The `sub` tag lowers a character in a word. On the other hand, the `sup` (superscript text) raises it. You can use superscript text for exponents and reference markers. Reference markers are something you may have noticed on wikipedia where the references are marked with numbers and at the bottom you see references for each of those markers.

```html
<p>Volume is measured in cm<sup>3</sup>.</p>
<p>See the note<sup>2</sup>.</p>
```

Wrap only the exponent or marker, leaving the unit or surrounding sentence at its normal position. A marker alone does not create a navigation link to a note. Later, you will learn about links which will you connect a marker reference to its explanation. The `<small>` tag identifies fine print or a side note.

## Exercise

Edit the two paragraphs in `index.html`.

1. Wrap only the `2` in `m2` with `sup` tag in the first paragraph.
2. Wrap only the note marker `1` with `sup` tag in the second paragraph.

Keep the text unchanged. Run to compare digit positions, then Submit.
