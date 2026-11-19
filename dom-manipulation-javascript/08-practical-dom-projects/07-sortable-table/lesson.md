---
title: "Sortable Table"
slug: sortable-table
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Sort existing table rows by title with a keyboard-accessible button and an aria-sort indicator.
seo_title: Sort an accessible HTML table | JavaScript DOM
seo_description: Learn to reorder table rows with Array.from, sort, and replaceChildren while keeping a column header's aria-sort state accurate.
seo_keywords:
  - sortable table JavaScript
  - table aria-sort
  - DOM replaceChildren
  - accessible table button
hints:
  - 'Replace the body’s children with the ordered elements using `body.replaceChildren(...rows)`.'
---

A workshop schedule needs an alphabetical session list. Reorder its existing rows when the button in the Session header is activated, while keeping each room attached to its session.

## Trace the sort

The button lives inside a `<th scope="col">`, and `aria-sort` belongs on that **header**, not the button. `none` means no sort yet; the first click makes it `ascending`, and the next makes it `descending`. Native buttons already respond to Enter and Space, so no custom key handler is needed.

In `script.js`, `Array.from(body.rows)` copies the current row elements into an array. `sort((a, b) => ...)` compares each row's first cell using `localeCompare` (alphabetical text comparison). Swapping the comparison order reverses the result. `body.replaceChildren(...rows)` moves those **same existing nodes** into sorted order—no HTML strings, regenerated row markup, or lost cell contents. Finally `setAttribute("aria-sort", direction)` tells assistive technology the current order. The button label remains meaningful even when the direction changes.

The three dots in `replaceChildren(...rows)` pass the array elements as separate arguments. Moving an entire row preserves the session-to-room relationship. The expression `condition ? first : second` chooses a value: this handler uses it to switch between ascending and descending.

`body.rows` is the table section's row collection; each row's `cells[0]` is its first cell. `Array.from` makes an array you can sort without changing the DOM yet. The comparison callback returns a negative number to place `a` before `b`, a positive number to place it after, or zero for an equal comparison. `localeCompare` supplies that sign for text; do not assume it returns exactly `-1` or `1`. This table uses simple text labels, not numeric quantities or dates.

The callback already computes the direction, sorts the array, and announces it on the header. Until you insert the ordered rows, changing the array does not change the visible table, so the unfinished preview can announce an order it has not applied.

## Your Tasks

1. In `script.js`, replace the body's children with the ordered `rows` after sorting. Move the existing row nodes rather than generating new markup.

Run after your edit. Activate Sort by session twice and watch the first column and header state each time. Tab to the button and press Enter; it sorts without any custom keyboard listener. The ascending order is Bookbinding, Clay, Printmaking; descending reverses it. Submit also changes a title to check that the same row nodes move with their room cells. The following exercise asks you to implement the sorting callback too.

## Learn more

MDN's [aria-sort reference](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-sort) explains the sortable-header state.
