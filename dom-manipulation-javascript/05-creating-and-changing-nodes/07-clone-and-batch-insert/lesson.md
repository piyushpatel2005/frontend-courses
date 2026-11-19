---
title: "Make independent deep copies"
slug: clone-and-batch-insert
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Copy a nested card with cloneNode(true) without moving or changing the original.
seo_title: Deep Clone a DOM Card | DOM Manipulation with JavaScript
seo_description: Use cloneNode(true) to create independent detached copies with nested content and safely change each copied card.
seo_keywords:
- cloneNode true
- independent DOM copies
- deep clone descendants
hints:
- 'Return `source.cloneNode(true)`; the argument keeps the descendants.'
---

The seed swap has a Thyme card with a nested name and note. Add Basil and Mint cards without moving the sample out of the list.

`example.cloneNode(true)` creates a detached copy of the element and all its descendants. `cloneNode(false)` copies only the outer element, without its child elements or text. Query `.plant-name` **inside the copy** before changing its `textContent`; the name is a `strong` element in this example.

A deep clone also copies attributes. Repeated IDs would no longer identify one element, so this sample uses classes. If your source contains IDs, remove or change them on the copy and update any matching label references before insertion. Listeners registered with `addEventListener` are not copied; you will meet listeners in the next section.

Each call creates a different element. Editing a copied name leaves the original and the other copy unchanged. The supplied loop appends each finished copy with the insertion method you already know.

## Your Tasks

1. Complete `copyCard(source)` in `script.js` to return a detached deep clone of the supplied element. Leave the original unchanged.

The loop, copied-name update, and ordinary list insertion are supplied. The null guard keeps the unfinished helper from throwing. Run after your edit: Thyme, Basil, and Mint should each have a Seed packet note. Change only `"Mint"` in the array to `"Sage"` and rerun; the other cards should stay unchanged. Restore Mint before Submit. The next lesson prepares several copies together before inserting them.
