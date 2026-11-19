---
title: "Search inside one element"
slug: safe-and-scoped-queries
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Scope querySelector to one card instead of searching the whole document."
seo_title: "Scope querySelector to an element | JavaScript DOM"
seo_description: "Find a status inside a supplied card, keeping matching elements in neighboring cards out of the search."
seo_keywords:
  - scoped querySelector
  - Element.querySelector
  - DOM search
hints:
  - "Return `card.querySelector(\".status\")` from `findStatus(card)`, not a query on `document`."
---

A document-wide query returns the first match anywhere in the page. That can be the wrong element when several cards reuse the same class.

You can call `querySelector()` on an element instead of `document`. The search then returns a matching descendant inside that element:

```javascript
const panel = document.querySelector("#help-panel");
const heading = panel.querySelector("h2");
```

Here `panel` is the container, not the requested heading. The second query looks inside it and cannot return a heading from a neighboring panel. It still returns `null` if there is no matching descendant.

## Find a card's status

Both kitchen cards contain `.status`. Complete `findStatus(card)` so it finds the status inside whichever card it receives. The supplied call passes the soup card and then updates the result's `textContent`. Run should show **Ready to serve** for soup while salad remains **In planning**.

The supplied `if (status !== null)` skips the update when the function returns no element. It keeps the starter runnable. The next lesson asks you to write guards yourself, including a guard for a missing container.

## Your task

1. In `findStatus(card)`, return the first `.status` descendant of the supplied `card` by calling that element's `querySelector()`. Do not search the whole document or hardcode the soup card.
