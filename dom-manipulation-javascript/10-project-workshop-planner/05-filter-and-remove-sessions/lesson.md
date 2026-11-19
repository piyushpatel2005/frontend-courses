---
title: "Filter And Remove Sessions"
slug: filter-and-remove-sessions
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Study delegated removal, visible counts, and keyboard-ready controls.
seo_title: Filter and remove live entries | DOM Workshop Planner
seo_description: "Remove the clicked entry from the source array while preserving hidden entries. Practice with native browser APIs and a focused coding task."
seo_keywords:
  - JavaScript DOM workshop planner
  - filter and remove sessions
  - accessible itinerary
hints:
  - "`array.splice(position, amount)` changes the array in place. Use `index` and a delete count of `1`, not the title or the visible-row position."
---

A library hold board shows a manageable way to filter and remove changing items. Use it as a model for finishing the workshop itinerary.

## Follow one update path

The query's `input` event calls `render()`, which tests each title with `toLowerCase().includes(...)` and sets each row's `hidden` property. It then writes the number of visible rows to a status region. Filtering does **not** delete the source array, so clearing the query restores all remaining entries.

Each row has a native `<button type="button">` with an action and its title in the accessible name. The click listener lives on the stable parent `<ul>`: `event.target.closest("button")` finds the clicked action, `list.contains` keeps unrelated buttons out, and `indexOf` finds the row's position. `splice` removes that entry from state before rerendering. Because real buttons handle Enter and Space, delegated clicks work for keyboard activation too.

The filter, row builder, delegation and focus return are supplied. The one missing operation removes the selected entry from the source array. Removing only its DOM row would be undone by `render()`.

Run the starter. Type `cloud` and activate a remove button; the list is rebuilt without deleting anything yet. After the task, remove one match and clear the query. The removed title must stay absent while the hidden garden entry returns.

![Removal uses the index among all rows](filtered-removal-state-flow.svg)

This completed removal uses query `cloud`: Cloud journal is row index 2, even while Garden calendar is hidden. Clearing the query afterward reveals the remaining garden entry.

## Your Tasks

1. In `script.js`, replace TODO 1 with `splice` on `holds` to remove exactly one entry at the supplied `index`. Keep the following render and focus calls.


`Array.from(list.children)` makes an array of the current rows. `indexOf(row)` finds a row’s position, and `holds.splice(index, 1)` removes one entry at that position. `splice` returns an array of the removed entries; `[0]` retrieves the one removed value when you need its name for feedback. Hidden rows still occupy their original positions. In the count expression, `.filter(item => !item.hidden)` creates an array containing only visible rows, and `.length` counts them. After removal, focus returns to the filter.
