---
title: "Read the page language"
slug: label-the-reading-room-language
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Read the current language from the document's root element."
seo_title: "Read document.documentElement.lang | JavaScript DOM"
seo_description: "Use the html element's lang property to read the current page language instead of hardcoding a language string."
seo_keywords:
  - document.documentElement
  - HTML lang property
  - JavaScript page language
hints:
  - "Return `document.documentElement.lang` from `readPageLanguage()`."
---

You returned the body element in the previous lesson. This page needs a property of the root `<html>` element instead: its language. The supplied `<html lang="en">` identifies English as the document's language.

`document.documentElement` reaches `<html>`. Its `lang` property reads the value of the `lang` attribute as a string. Chain those property reads:

```javascript
const language = document.documentElement.lang;
console.log(language);
```

For a page whose opening tag is `<html lang="es">`, the value is `"es"`. Reading the property keeps your code tied to the page; returning a fixed `"en"` would only work for English.

## Supplied badge wiring

Edit only the return statement in `readPageLanguage()`. The code below the function is supplied: it calls your function, prints its result, and stores the result in `document.body.dataset.language`. That last property corresponds to the body's custom HTML attribute `data-language`. Supplied CSS uses the attribute to display the badge. You do not need to write that wiring; a later lesson practices `dataset` directly.

Run with the supplied English page to see **English page ready**. Your function must also read other language values correctly. Tests temporarily vary the root's language and restore it afterward.

## Your task

1. Replace the empty-string return in `readPageLanguage()` with the current `<html>` element's `lang` value, reached through `document.documentElement`. Do not return a hardcoded language.
