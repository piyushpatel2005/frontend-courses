---
title: "Take an array snapshot of a collection"
slug: add-backup-makerspace-stations
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Copy a collection's current element references into an array before adding more matches."
seo_title: "Array.from for DOM collection snapshots | JavaScript DOM"
seo_description: "Create a fixed array snapshot of an HTMLCollection so adding matching nodes does not extend the set being processed."
seo_keywords:
  - Array.from HTMLCollection
  - DOM snapshot
  - live collection iteration
hints:
  - "Return `Array.from(collection)` from `snapshot(collection)`."
---

A live collection changes as the page changes. If you iterate it while adding matching elements, you can keep extending the work. Take a fixed snapshot first when you mean to process only the original elements.

`Array.from(collection)` creates an Array containing the current entries:

```javascript
const liveCards = document.getElementsByClassName("card");
const originalCards = Array.from(liveCards);
```

The array has methods such as `forEach`, `map`, and `filter`. Its membership no longer follows the live collection. Its entries still refer to the same elements: changing an element through the array changes the page. This is not a deep copy of the DOM.

## Keep backups out of the original set

The supplied makerspace script asks `snapshot()` for the two original stations. It labels those originals and adds one backup for each. The backups must not become more originals.

Only the return statement in `snapshot(collection)` is unfinished. All loops, text updates, and node creation are supplied setup. As in the previous lesson, `createElement` makes a detached list item, `className` assigns its class, and `appendChild` inserts it. A string `replace()` removes the staffed suffix from each backup name; it does not change the original station.

With the completed snapshot, Run shows two staffed originals and two backups. The live count is four; the earlier static NodeList count remains two. Your function must also work with other collections and empty collections.

## Your task

1. Return a new array containing the supplied `collection`'s current entries using `Array.from(collection)`.
