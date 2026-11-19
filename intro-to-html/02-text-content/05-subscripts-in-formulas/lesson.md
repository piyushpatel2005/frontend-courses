---
title: "Subscripts in formulas"
slug: "subscripts-in-formulas"
order: 5
language: "html"
lesson_type: "coding"
summary: "Mark a formula digit as subscript without lowering the surrounding symbols."
seo_title: "Subscripts in formulas | Introduction to HTML"
seo_description: "Mark a formula digit as subscript without lowering the surrounding symbols."
seo_keywords: ["HTML", "subscripts in formulas", "HTML practice"]
runtime: "srcdoc"
---

There are also few other inline elements that you can use inside a text content. For example, chemical formulas often need some characters below the text baseline. Wrap those characters in `<sub>` (subscript text) tag.

```html
<p>Carbon dioxide: CO<sub>2</sub></p>
```

Only the digit is lowered. Wrapping the entire formula would lose that relationship.

## Exercise

Edit `index.html` without changing the supplied words or punctuation.

1. Wrap only the `2` in `H2O` with `<sub>`.

Run to see the lowered digit, then Submit. The next lesson raises characters for exponents and note markers.
