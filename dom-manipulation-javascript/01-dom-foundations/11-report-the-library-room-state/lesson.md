---
title: "Identify element and text nodes"
slug: report-the-library-room-state
order: 11
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Read nodeType to distinguish an element from the text node inside it."
seo_title: "Element and text node types | JavaScript DOM"
seo_description: "Inspect an element and its first child, then read their nodeType values without confusing text nodes with HTML elements."
seo_keywords:
  - nodeType
  - element node
  - text node
  - firstChild
hints:
  - "Return `node.nodeType` from `readNodeType(node)`; the supplied calls pass different nodes."
---

The DOM tree includes more than elements. A paragraph's words are stored in text nodes inside the paragraph element. This difference matters when you move through the tree.

For this exact HTML:

```html
<span id="label">Packet</span>
```

The span is an element node, and **Packet** is inside its first child, a text node. An element's `firstChild` property returns its first child node, or `null` if it has no children. It does not promise an element: whitespace and comments are nodes too.

Every node has a numeric `nodeType` property. `1` identifies an element; `3` identifies text. For example:

```javascript
const label = document.querySelector("#label");
console.log(label.nodeType);
console.log(label.firstChild.nodeType);
```

For the exact markup above, these reads give `1` and `3`. Moving the word to a new line does not make it an element; whitespace is still text.

## Read the supplied nodes

The input and its current/default report are completed setup from the last lesson. The new task is the `readNodeType(node)` function. The supplied code selects `#room-label`, passes the element and its first child to your function, and displays their returned numbers as `1 / 3`.

Keep the supplied HTML, report wiring, and input setup. You only need to replace one return statement. Tests pass element and text nodes in different orders, so return the property rather than one fixed number.

## Your task

1. Return the supplied node's `nodeType` from `readNodeType(node)`.

You can now tell the difference between a whole document, an element reference, a property value, and a text node. Next, connect a page update to the moment the document becomes available.
