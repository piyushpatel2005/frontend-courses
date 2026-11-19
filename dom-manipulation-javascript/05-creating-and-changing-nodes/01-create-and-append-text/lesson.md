---
title: "Create And Append Text"
slug: create-and-append-text
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Create a new list item with createElement, give it safe text, and append it to a parent.
seo_title: Create an Element and Append It | DOM Manipulation with JavaScript
seo_description: See how createElement, textContent and append build a safe new DOM node in a beginner JavaScript
  example.
seo_keywords:
- createElement
- append child
- textContent safe text
hints:
- 'Create an `li` with `document.createElement`, set its `textContent`, then `return` it.'
---

The garden supply board already lists Gloves. Add Watering cans without rewriting the list's HTML. You will use the selectors and safe text updates from the previous section.

`document.createElement("li")` creates an **element node**, not a text node on its own. At first it has no parent: it is detached, so the preview cannot show it. Set its `textContent` to give it a label, then call the list's `append` method to insert it as the last child.

```javascript
const item = document.createElement("li");
item.textContent = "Watering cans";
document.querySelector("#supplies").append(item);
```

`append` does not copy a node. If you append the same node elsewhere, it moves from its old parent to the new one.

![One prepared node before and after insertion](detached-node-insertion.svg)

The second snapshot is the completed preview. It contains the same prepared node, inserted by the supplied call after your helper returns it.

## Your Tasks

1. Complete `makeSupply(label)` in `script.js` so it returns a new detached `li` with `label` as its literal text. Replace `return null` with your preparation code and return the element.

The insertion at the bottom is supplied. It calls your function and appends the returned element; its null guard keeps the unfinished starter safe. Your function should not insert the node itself. Run after completing it: Watering cans should follow Gloves. Temporarily use `"<b>Watering cans</b>"` as the supplied call's argument; the brackets should remain visible. Restore the original argument before Submit.
