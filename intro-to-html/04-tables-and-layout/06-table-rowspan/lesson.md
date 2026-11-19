---
title: "Span table rows with rowspan"
slug: "table-rowspan"
order: 6
language: "html"
summary: "Merge a repeated day across two schedule rows with rowspan and preserve the column positions in the following rows."
seo_title: "Span table rows with rowspan | Introduction to HTML"
seo_description: "Merge a repeated day across two schedule rows with rowspan and preserve the column positions in the following rows."
seo_keywords: ["HTML rowspan", "table row spans", "HTML schedule table"]
validationRules: []
hints: ["Put `rowspan=\"2\"` on the first `Saturday` cell.", "Remove the second `Saturday` cell; the earlier cell already occupies that slot."]
lesson_type: "coding"
runtime: "srcdoc"
---

`colspan` extends across columns. `rowspan="2"` extends a cell down through two rows, including the row where it starts. The next row must leave room for the occupied slot instead of supplying a second cell for it.

```html
<table>
  <caption>Room bookings</caption>
  <thead>
    <tr><th scope="col">Time</th><th scope="col">Room</th><th scope="col">Activity</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">09:00</th><td rowspan="2">Room A</td><td>Reading</td></tr>
    <tr><th scope="row">10:00</th><td>Writing</td></tr>
    <tr><th scope="row">11:00</th><td>Room B</td><td>Drawing</td></tr>
  </tbody>
</table>
```

Room A occupies the middle slot in the first two rows. In the second row, Writing goes into the Activity column because the Room slot is already occupied. The third row needs its own room cell again: the span has ended.

Do not add an empty `<td>` as a placeholder in the second row. That is still a real cell and would shift the activity into an extra column. Keep the spanned rows in the same `tbody`; a cell must not cross into another row group. Use a span only when the shared value really applies to every covered row. Repeating the value is often simpler for tables that people need to sort or edit.

## Exercise

This variation of the schedule has two Saturday entries followed by one Sunday entry. The headers and all data are supplied in `index.html`; no announcement row is needed here.

1. Give the first `Saturday` data cell `rowspan="2"` and remove the second `Saturday` cell. Keep both time headers, both station cells, and the complete Sunday row unchanged.

Run to check that Book mending still appears under Station and Sunday still appears under Day. Then Submit. Adding the attribute and removing the covered cell are one grid change; doing only half leaves the table misaligned.
