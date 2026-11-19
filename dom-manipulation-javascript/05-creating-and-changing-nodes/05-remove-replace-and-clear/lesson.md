---
title: "Detach unwanted nodes"
slug: remove-replace-and-clear
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Detach unwanted nodes while keeping their parent and the surrounding page.
seo_title: Detach DOM Nodes Safely | DOM Manipulation with JavaScript
seo_description: Use remove and empty replaceChildren to detach unwanted DOM nodes while keeping their parent and JavaScript references.
seo_keywords:
- DOM remove
- detach DOM nodes
- replaceChildren safe clearing
hints:
- 'Call `node.remove()`; removing a node twice is safe when you retain the same reference.'
---

Appending an existing node moves it between parents. You can also detach a node without putting it anywhere else. Remove the expired announcement from the community notice board while leaving its list and current notices alone.

`element.remove()` detaches that element from its parent. The element still exists if a variable refers to it; removal does not erase its text or descendants.

```javascript
const oldNotice = document.querySelector("#expired");
oldNotice.remove();
console.log(oldNotice.parentNode);
```

The console value is `null`: the retained element no longer has a parent. You could append that same element again later.

## Choose the scope of removal

To detach every child of a parent, call `parent.replaceChildren()` with no arguments. Here `document.querySelector("#scratch").replaceChildren()` empties Scratch notes but keeps its `ul`. This is the same detachment model at a larger scope. Calling `remove()` on that `ul` would remove the list itself instead.

The scratch-list clearing is supplied so you can compare the scopes. No new nodes are created by either operation, and neither needs an HTML string.

## Your Tasks

1. Complete `removeNotice(node)` in `script.js` so it removes the supplied element while preserving its parent and neighbors. Calling it again on the same detached element should remain safe.

Run: Old meeting should disappear and Scratch notes should have no items. Market on Tuesday and Volunteer picnic must remain in their original order. The next lesson replaces an incorrect entry rather than only removing it.

Calling `remove()` again on the same element is safe. Querying a removed ID again returns `null`, however, so guard a fresh query before calling a method on it. This helper receives an existing element, not a selector.
