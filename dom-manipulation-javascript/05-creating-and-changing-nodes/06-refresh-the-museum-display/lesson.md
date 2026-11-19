---
title: "Refresh the museum display"
slug: refresh-the-museum-display
order: 6
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Remove an expired display, replace an inaccurate label, and empty a draft list safely.
seo_title: "Refresh the museum display | JavaScript DOM"
seo_description: "Remove an expired display, replace an inaccurate label, and empty a draft list safely."
seo_keywords:
- remove node patterns
- replaceWith patterns
- safe DOM clear
hints:
- '`replaceChildren()` with no arguments empties a parent without deleting it.'
- 'Create a new `li`, set `textContent`, then pass it to the old hours element’s `replaceWith` method.'
---

The museum display contains last month's tour, an incorrect opening time, and a draft list. Removing the tour and clearing drafts reuse the detachment operations from the previous lesson. The new operation is replacing one entry while keeping its position.

`oldElement.replaceWith(newElement)` detaches the old element and inserts the new one where it was. Call the method on the element being replaced, not on its parent. Build the replacement first with `createElement` and `textContent`, which you already used to add list items.

For example, correcting a market announcement would use:

```javascript
const current = document.createElement("li");
current.textContent = "Market on Friday";
document.querySelector("#outdated").replaceWith(current);
```

Afterward the new item occupies the old item's position and the neighboring notices are unchanged. The old `#outdated` element is detached; the new element does not inherit its ID. Changing only the old element's `textContent` would keep the old node instead of replacing it.

Edit `script.js`. For the museum's hours, prepare a new text-only `li` and replace `#old-hours`. Keep Sculpture walk immediately after the replacement. Tasks 1 and 3 review removal at one-node and all-children scope; task 2 practices replacement.

## Your Tasks

1. Remove `#expired` while keeping its parent `#exhibits`.
2. Replace `#old-hours` with a new text-only `li` labeled `Gallery opens at 10 am`, in the same position before Sculpture walk.
3. Empty `#drafts` with `replaceChildren()` without removing the list itself.

Run after each change. The first step removes only the expired tour; the second corrects the hours; the third clears the draft. Submit checks those outcomes separately in that order.
