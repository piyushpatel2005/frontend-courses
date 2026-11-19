---
title: "Select all matching elements"
slug: select-all-matches
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Use querySelectorAll to return a static NodeList of every matching element."
seo_title: "Select all matches with querySelectorAll | JavaScript DOM"
seo_description: "Read the length and entries of a NodeList returned by querySelectorAll, including an empty result and static membership."
seo_keywords:
  - querySelectorAll
  - static NodeList
  - DOM selection
hints:
  - "Return `document.querySelectorAll(selector)` from `findAll(selector)`."
---

`querySelector()` returns one element or `null`. To select every matching element, use `document.querySelectorAll()` with a CSS selector string instead.

Its result is a **NodeList**, an ordered collection of nodes. This method's list contains the matching elements in document order. You can read its `length` and use an index, much as you do with an array:

```javascript
const notes = document.querySelectorAll(".note");
console.log(notes.length);
console.log(notes[0]);
```

If the page has three matching notes, the length is three and index `0` holds the first element. With no matches, the result is an empty NodeList, not `null`; its length is zero and index `0` is `undefined`.

A NodeList is not an Array. It supports `forEach`, which you will use next, but does not provide array methods such as `map` or `filter` directly.

## A list captured at query time

The NodeList from `querySelectorAll()` is **static**: adding a matching element later does not add it to an earlier list. Running the query again produces a new list including the new match. The entries still refer to live elements, so changing a selected element changes the page.

The supplied market page has three `.stall` paragraphs. Complete `findAll(selector)`, then Run to inspect the count for `.stall` and the empty result for `.missing`. No text changes yet; this task is about finding the collection.

## Your task

1. Return `document.querySelectorAll(selector)` from `findAll(selector)`, using its supplied selector rather than a fixed one.
