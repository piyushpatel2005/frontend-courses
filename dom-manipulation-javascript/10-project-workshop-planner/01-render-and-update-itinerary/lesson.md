---
title: "Render And Update Itinerary"
slug: render-and-update-itinerary
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Trace state into safe DOM rows and rerender a changed booking.
seo_title: Read and update a live itinerary | DOM Workshop Planner
seo_description: "Update a booking object before rerendering its itinerary. Practice with native browser APIs and a focused coding task."
seo_keywords:
  - JavaScript DOM workshop planner
  - render and update itinerary
  - accessible itinerary
hints:
  - "Array indexes start at zero. Assign the new string to `bookings[0].time`; changing only the row text would be lost on the next render."
---

A studio booking board changes its opening time. Follow the data from an array to the visible list, then watch a click redraw the page.

## Follow the render

`bookings` is the source of truth. `paint()` clears old rows with `replaceChildren()`, creates each `<li>`, assigns a string through `textContent`, and appends it. This avoids treating a booking name as HTML. The button changes the array first, then calls `paint()` again. A `button` already works with pointer, Enter, and Space; it does not need a custom key handler.

The directory project changed cards directly. This planner instead keeps booking data in an array and rebuilds the list from that data. Each object is one session: `name` is its visible title and `time` is a display string, not a date or a duration. The supplied renderer and click listener already work; the missing edit belongs to the data.

For example, `bookings[1].name = "Evening ceramics"` changes the second object. Calling `paint()` afterward makes that change visible. Calling `paint()` alone simply displays the same data again.

Run the starter and activate **Update first session time**. Nothing changes yet. Complete the task, Run again, then activate the button twice: the first row should read `09:30 — Clay wheel` and the list should still contain two rows.

![Updated booking state is rendered into two rows](workshop-state-render-flow.svg)

In the completed update, only the first time changes. The second booking remains in the array and in the rebuilt list.

## Your Tasks

1. In `script.js`, replace TODO 1 with an assignment that changes the first booking's `time` to `"09:30"`. Keep the supplied `paint()` call after it.


`replaceChildren()` with no arguments empties the list before rebuilding it. It does not clear the `bookings` array. The button changes the first object in that array, so the next render keeps the updated time.
