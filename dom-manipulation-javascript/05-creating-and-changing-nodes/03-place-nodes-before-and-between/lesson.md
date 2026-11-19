---
title: "Place Nodes Before And Between"
slug: place-nodes-before-and-between
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Use prepend and insertBefore to position new nodes at the beginning and before a chosen child.
seo_title: Place Nodes Before and Between | DOM Manipulation with JavaScript
seo_description: Compare prepend with insertBefore to place DOM elements at specific positions in a JavaScript list.
seo_keywords:
- DOM prepend
- insertBefore example
- node placement
hints:
- 'Call `parent.insertBefore(node, anchor)`; the parent owns the insertion method.'
---

The trail board needs an urgent notice first and a reminder before Sunday's walk. You already know how to create a labeled element; now choose where it belongs.

`parent.prepend(node)` inserts at the beginning. `parent.insertBefore(node, referenceChild)` inserts directly before a particular child of that parent. Passing `null` instead of a reference child puts the new node at the end. A reference from a different parent causes an error.

```javascript
const board = document.querySelector("#notices");
const reminder = document.createElement("li");
reminder.textContent = "Bring water";
board.insertBefore(
  reminder, document.querySelector("#sunday")
);
```

Like `append`, these methods move an existing node rather than copying it. They also preserve the surrounding items.

![Final child order after insertBefore](node-placement-map.svg)

In this completed preview, the supplied `prepend` puts the urgent notice first. The reminder is inserted before the existing `#sunday` child.

## Your Tasks

1. Complete `placeBefore(parent, node, anchor)` in `script.js` so it inserts the supplied node before the anchor. When the anchor is `null`, insert at the end.

The urgent item's `prepend` call and both labeled nodes are supplied. Your function chooses the reminder's position; do not create a replacement node inside it. Run after your edit: the order should be Bridge inspection today, Saturday walk, Bring water, Sunday walk. Change the call's anchor to `#saturday`, then to `null`, and observe the new positions. Restore `#sunday` before Submit.
