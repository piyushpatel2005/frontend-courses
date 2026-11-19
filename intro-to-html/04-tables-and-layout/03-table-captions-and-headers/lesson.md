---
title: "Table captions and header relationships"
slug: "table-captions-and-headers"
order: 3
language: "html"
summary: "Name an HTML table with caption and connect its data to column and row headers using th and scope."
seo_title: "Table captions and header relationships | Introduction to HTML"
seo_description: "Name an HTML table with caption and connect its data to column and row headers using th and scope."
seo_keywords: ["HTML caption", "th scope col", "th scope row"]
validationRules: []
hints: ["Put `<caption>` first inside `<table>`.", "Use `<th scope=\"col\">` for column labels and `<th scope=\"row\">` for time labels."]
lesson_type: "coding"
runtime: "srcdoc"
---

Rows and cells arrange the schedule, but their labels also need meaning. A `<td>` holds data. A `<th>` identifies a header, and its `scope` says which cells it labels.

- `scope="col"` labels a column below the header.
- `scope="row"` labels the other cells in the same row.

The header’s role comes from that relationship, not its default bold appearance. A `<caption>` gives the whole table a visible name. Put it directly inside `<table>`, before any rows or row groups. A page heading names the page; the caption identifies this particular table.

```html
<table>
  <caption>Workshop places</caption>
  <tr>
    <th scope="col">Workshop</th>
    <th scope="col">Places</th>
  </tr>
  <tr><th scope="row">Pottery</th><td>8</td></tr>
  <tr><th scope="row">Painting</th><td>6</td></tr>
</table>
```

Here, Places labels the numeric column. Pottery labels the row containing 8. The caption names the complete set of data. Changing a cell to a header means changing both its opening and closing tags, then adding `scope` to the opening tag.

## Exercise

The schedule entries are supplied in `index.html`. For this labeling practice, the first row and both time cells deliberately start as ordinary `<td>` cells. You do not need to rebuild the entries.

1. Add `<caption>Two-day repair schedule</caption>` as the first element inside the table.
2. Change the first row’s `Time`, `Day`, and `Station` cells to `<th scope="col">`, keeping their order and text.
3. Change the `10:00` and `11:00` cells to `<th scope="row">`. Keep the day and station cells as `<td>`.

Run to read the caption and headers, then Submit. Bold text alone would not express these header relationships. Next you will separate the header row from the schedule entries with row groups.
