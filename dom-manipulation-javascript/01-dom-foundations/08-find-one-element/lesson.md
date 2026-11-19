---
title: "Find one element with querySelector"
slug: find-one-element
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Use a CSS selector string to find the first matching element, or receive null."
seo_title: "Find one element with querySelector | JavaScript DOM"
seo_description: "Select an element by id, class, or tag with document.querySelector and recognize null when no element matches."
seo_keywords:
  - document.querySelector
  - CSS selector string
  - DOM null
hints:
  - "Return `document.querySelector(selector)` from `findElement(selector)`."
---

`document.body` reaches a whole page region. To work with a particular paragraph, JavaScript needs a more specific reference. `document.querySelector()` finds the first element matching a CSS selector.

## Pass a selector string

You already use selectors in CSS. Pass the same kind of selector as a JavaScript string:

```javascript
const heading = document.querySelector("h1");
```

`querySelector` is a method on `document`. Its argument says what to find; its return value is the matching element. The variable holds that live element, not its text.

Use `"#garden-status"` for an id, `".tip"` for a class, or `"p"` for a tag. Keep the quotes: the selector is a string. This page has two `.tip` paragraphs. A query for `".tip"` returns only the first in document order.

If the selector is valid but no element matches, the result is `null`. Reading a property of `null` would cause a TypeError, so a later lesson will guard optional elements. An invalid selector, such as an unmatched `[`, throws an error instead; use valid CSS selectors here.

## Try the supplied calls

The function `findElement(selector)` receives a selector string. Implement its return statement, then Run. The supplied calls print whether the status was found and whether a missing selector returned `null`. They do not change page content. Tests also check the first of several matching elements.

## Your task

1. In `findElement(selector)`, return the result of calling `document.querySelector()` with the supplied `selector`. Do not hardcode one element or selector.
