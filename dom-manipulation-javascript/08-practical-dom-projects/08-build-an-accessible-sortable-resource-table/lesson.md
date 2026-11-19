---
title: "Build an accessible sortable resource table"
slug: build-an-accessible-sortable-resource-table
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Build a sortable table that reorders existing DOM rows and announces ascending or descending order.
seo_title: "Build an accessible sortable resource table | JavaScript DOM"
seo_description: "Build a sortable table that reorders existing DOM rows and announces ascending or descending order."
seo_keywords:
  - sortable table patterns
  - JavaScript table rows
  - aria-sort ascending descending
  - DOM mini project
hints:
  - 'Copy rows with `Array.from(body.rows)`, then compare first-cell text with `localeCompare`.'
  - 'Keep `aria-sort` on the column header; `replaceChildren(...rows)` moves the original rows.'
---

The neighborhood tool library lists available resources out of order. Add a sort button to the Resource header, then make it reorder the three existing rows alphabetically in either direction. The preceding workshop demo shows the full pattern.

## Transfer the pattern

Here is a separate worked example: a book table with its own IDs. The `th` describes the sort; the button activates it. The rows are moved rather than rebuilt:

```html
<th id="book-heading" scope="col" aria-sort="none">
  <button id="sort-books" type="button">
    Sort books
  </button>
</th>
<tbody id="books">
  <tr><td>Zines</td></tr>
  <tr><td>Atlases</td></tr>
</tbody>
```

```javascript
const books = document.querySelector("#books");
const heading = document.querySelector("#book-heading");
document.querySelector("#sort-books")
  .addEventListener("click", () => {
    const next =
      heading.getAttribute("aria-sort") === "ascending"
        ? "descending"
        : "ascending";
    const rows = Array.from(books.rows);
    rows.sort((a, b) => next === "ascending"
      ? a.cells[0].textContent.localeCompare(
          b.cells[0].textContent
        )
      : b.cells[0].textContent.localeCompare(
          a.cells[0].textContent
        ));
    books.replaceChildren(...rows);
    heading.setAttribute("aria-sort", next);
  });
```

`Array.from` makes an array of the row elements; `localeCompare` compares words; `replaceChildren(...rows)` reattaches those very elements. The `aria-sort` value begins at `none`, then alternates `ascending` and `descending`. Use a real button so Enter and Space already work. For your resource table, retain the category cells with their original rows.

Edit `index.html` for the button and `script.js` for the marked listener steps. The supplied optional `?.` skips listener registration while the button is still missing, so the unfinished starter can Run without throwing. Add the button with `id="sort-resources"` to connect it. Run to inspect each direction, then Submit. Sorting should also work if another resource row is added; do not hardcode the three titles.

## Your Tasks

1. In the Resource header, add a labelled `type="button"` sort control with `id="sort-resources"` and initialize that header with `aria-sort="none"`.
2. On its first click, sort whole resource rows A–Z and mark the header `aria-sort="ascending"`.
3. On the next click, sort the whole rows Z–A and mark `aria-sort="descending"`; keep alternating on subsequent clicks.

Tasks 2 and 3 depend on the button from task 1. Task 3 also needs the sorting and announcement code from task 2; changing a direction variable alone cannot reorder anything. Replace the temporary `const direction = "ascending"` for task 3 instead of declaring a second variable with that name.

Try keyboard activation, then click again. Watch both columns: a category must stay with its resource, while the header's announced direction follows the visible order.

You can now filter, reveal, add, remove, and reorder existing page content without losing accessible controls or treating visitor text as HTML.
