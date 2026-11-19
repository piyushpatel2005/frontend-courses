---
title: "Text Content And Safe HTML"
slug: text-content-and-safe-html
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Read descendant text without returning HTML markup or changing the element."
seo_title: "Read textContent without HTML markup | JavaScript DOM"
seo_description: "Compare textContent with innerHTML and read an element's descendant text, including hidden text, without modifying its content."
seo_keywords:
- JavaScript DOM
- textContent and innerHTML
- browser preview
- safe text rendering
hints:
  - "Return `element.textContent` from `readText(element)`, not `element.innerHTML`."
---

A visitor submits a note containing angle brackets. Show the note as written, without turning any of it into HTML.

`textContent` reads or writes an element's text. Assigning it replaces the element's children with plain text. `innerHTML` instead parses a string as markup, which can create elements and introduce unsafe content. Use `textContent` for visitor input and remote data. Reserve `innerHTML` for markup you control and trust.

```javascript
const boardNote = document.querySelector("#board-note");
const visitorNote = "I brought <seedlings> today";
boardNote.textContent = visitorNote;
```

![Literal text versus parsed HTML](text-content-vs-inner-html.svg)

These are two assignments of the same illustrative string. The inner outline represents a `strong` element containing text; the assessed `readText` function only reads an existing element.

Run the preview. It prints `<seedlings>` rather than creating an element with that name. Change the string in `script.js` to `"<strong>hello</strong>"` and Run: the tags should appear as text, not bold formatting. Restore the original note afterward.

The supplied assignment displays the note safely. Reading `textContent` gives the combined descendant text, including hidden descendants. It does not return HTML source. For `<p>Hello <strong>there</strong></p>`, the paragraph's `textContent` is `"Hello there"`; its `innerHTML` includes the `<strong>` markup. Reading does not change either the words or the child elements.

The new function `readText(element)` receives an element. Its supplied call prints the board's text in the Console. The tests also give it nested markup and hidden text so a fixed string cannot substitute for reading the element.

## Your task

1. Return the supplied element's `textContent` from `readText(element)`, preserving its descendant text without returning markup or changing the element.
