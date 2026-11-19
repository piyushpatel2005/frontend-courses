---
title: "Accessible Add Remove Flow"
slug: accessible-add-remove-flow
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: 'Explore a seed-swap table: new rows use textContent, and one parent handles
  Remove clicks.'
seo_title: Trace safe additions and delegated removal | DOM Manipulation with JavaScript
seo_description: Keep keyboard focus useful after a delegated removal in a seed-swap list, with safe additions and feedback supplied.
seo_keywords:
- JavaScript DOM manipulation
- accessible delegated removal demo
- browser DOM project
hints:
- 'After removal and its announcement, call `seedName.focus()` to return to the surviving input.'
---

The seed-swap table supplies additions and delegated removal. Complete the focus handoff after a row disappears, before combining these behaviors with the directory's search and selection.

## Follow both events

`submit` prevents navigation, trims the value, and gives feedback when it is blank. For a valid variety, `createElement` builds a row and `textContent` places the visitor’s text in it; typed angle brackets are not parsed as HTML. A real button with a specific label travels with the row. The parent `#seed-list` receives bubbled clicks from every Remove button, including future buttons, and the live status region announces the outcome.

Run it with `<em>Marigold</em>`, remove the new entry, then remove Sunflower. You should see literal brackets and two working buttons. In the directory exercise you will reuse the *mechanics* while retaining search and selected details; it has different fields and data.

After an invalid submission or a successful addition, the supplied code focuses the seed field. Removal needs the same handoff: deleting the focused Remove button leaves that control unavailable. Move focus to the surviving seed field after the row has been removed and announced.

## Your Tasks

1. At the end of the delegated removal callback in `script.js`, focus `seedName` so keyboard users can continue after removal.

Run and remove the last row with Space while its Remove button is focused. The seed field should become focused. Add another variety and repeat, then Submit. Duplicate varieties are separate entries in this example; moving focus must not remove an extra row.
