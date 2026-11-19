---
title: "Make two exhibit cards"
slug: make-two-exhibit-cards
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Deep-clone an existing exhibit card twice and append the copies as a prepared batch.
seo_title: "Make two exhibit cards | JavaScript DOM"
seo_description: "Deep-clone an existing exhibit card twice and append the copies as a prepared batch."
seo_keywords:
- cloneNode patterns
- deep clone descendants
- DocumentFragment patterns
hints:
- 'Call `original.cloneNode(true)`, then query the name within the copy, not within the original.'
---

The gallery's Clay vessel card is the sample. Prepare Woven basket and Glass bead copies with the same nested title and Collection item note.

Edit `script.js`. The supplied `original` refers to the sample. `makeExhibit(name)` should return a detached copy, while `addExhibits()` handles insertion. The call at the bottom runs `addExhibits` once. Keep the supplied `window` references so the checks can call the helpers separately.

A deep clone keeps the nested `strong` title and `span` note. Find `.exhibit-name` within the copy, not through `document`, or you could rename Clay vessel instead. This preparation repeats the previous lesson's copying technique.

## Prepare a batch before insertion

`document.createDocumentFragment()` creates a detached holder for nodes. Append prepared nodes to this fragment just as you appended them to a list. Then append the fragment to the visible list. The browser transfers its children, in order, without adding a wrapper element. The fragment itself becomes empty.

Here is the transfer using two already-prepared nodes:

```javascript
const batch = document.createDocumentFragment();
batch.append(firstCard, secondCard);
list.append(batch);
console.log(batch.childNodes.length);
```

The console value is `0` after insertion. The cards now belong to `list`, not to `batch`. Appending that empty fragment a second time adds nothing; a new batch must contain new cards. A fragment groups preparation, but it does not clone its children or guarantee a speed improvement.

![Prepared exhibit cards move out of a fragment](fragment-children-move.svg)

The snapshots show the same prepared copies moving into `#exhibits`, not being cloned again during append. Clay vessel already belongs to the list; the emptied batch is the same fragment shown before insertion.

In this exercise, create the fragment inside `addExhibits()` so every call prepares its own batch. Use your copying helper for the two children.

## Your Tasks

1. Complete `makeExhibit(name)` to return a detached deep clone with the supplied name as literal text. Keep the sample and the copied Collection item note unchanged.
2. Complete `addExhibits()` to put `Woven basket` and `Glass bead` copies in a `DocumentFragment`, then append that batch after Clay vessel.

After step 1, Run still shows only the sample; Submit can inspect the detached copy. Task 2 depends on task 1 because it inserts that helper's returned nodes. After step 2, all three cards should appear in order, with no extra wrapper around the new cards. Each call to `addExhibits()` adds two new copies; it does not clear or replace existing cards.
