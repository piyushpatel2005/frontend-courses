---
title: "Move between parents and children"
slug: travel-through-the-tree
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Follow direct parent and element-child relationships in the DOM tree."
seo_title: "DOM parentElement and children | JavaScript DOM"
seo_description: "Reach an element's immediate parent and its first direct element child, without mistaking whitespace text for an element."
seo_keywords:
  - parentElement
  - children
  - HTMLCollection
hints:
  - "Return `element.parentElement` from `getParent(element)`."
  - "Return `element.children[0]` from `getFirstElementChild(element)`."
---

A selector finds a match by name or pattern. Once you have an element, its position in the tree gives you another route to nearby elements.

`parentElement` returns the immediate parent element, or `null` when there is none. `children` is an **HTMLCollection** of direct element children. It has `length` and indexed entries, but is not an Array and does not provide `forEach`. Index `0` is the first element child; it is `undefined` when the collection is empty.

For this markup:

```html
<section>
  <h2>Opening times</h2>
  <p class="note">Weekdays only</p>
</section>
```

The paragraph's `parentElement` is the section. The section's `children[0]` is the heading. Unlike `firstChild`, which you met earlier, `children` skips text nodes such as whitespace between tags.

```javascript
const note = document.querySelector(".note");
const section = note.parentElement;
const heading = section.children[0];
```

An HTMLCollection is live: its entries follow changes to those children. The later collection lesson examines that behavior. Here you only read the current relationship.

## Follow the book card

The supplied page places `.featured` directly inside the first article. Its heading is the article's first element child. Two small functions return these relationships; supplied reporting prints the parent element and the first child in the Console. Neither function needs the other to earn credit.

## Your tasks

1. In `getParent(element)`, return the supplied element's immediate `parentElement`.
2. In `getFirstElementChild(element)`, return index `0` from the supplied element's `children` collection.
