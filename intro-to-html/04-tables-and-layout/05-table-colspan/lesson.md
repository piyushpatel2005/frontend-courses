---
title: "Span table columns with colspan"
slug: "table-colspan"
order: 5
language: "html"
summary: "Replace two cells with one announcement spanning two columns while keeping a three-column HTML table aligned."
seo_title: "Span table columns with colspan | Introduction to HTML"
seo_description: "Replace two cells with one announcement spanning two columns while keeping a three-column HTML table aligned."
seo_keywords: ["HTML colspan", "table column spans", "table grid"]
validationRules: []
hints: ["Use `<td colspan=\"2\">` for a message that occupies two columns.", "Remove the two old cells; do not keep them beside the spanning cell."]
lesson_type: "coding"
runtime: "srcdoc"
---

The schedule has three columns. An announcement can apply across the Day and Station columns rather than belong to either one separately. `colspan="2"` makes one cell occupy two column slots in the same row.

```html
<table>
  <caption>Room availability</caption>
  <thead>
    <tr><th scope="col">Time</th><th scope="col">Room A</th><th scope="col">Room B</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">09:00</th><td>Open</td><td>Open</td></tr>
    <tr><th scope="row">10:00</th><td colspan="2">Closed for cleaning</td></tr>
  </tbody>
</table>
```

At 10:00, the time cell takes one slot and the message takes two. That still fills three columns. The row contains only two cell elements because the second one does the work of two ordinary cells.

Do not keep three cells and also make one span two columns: that would create four slots and push the table out of alignment. A span changes the grid; it does not merely make text wider. The other rows can keep their separate cells.

## Exercise

In `index.html`, the first two schedule entries and their headers are complete. The last row already has its `12:00` time header, but the announcement is split between two data cells. This table omits a summary footer because the announcement is an entry in the schedule, not a total.

1. In the last row, replace the two data cells with one `<td colspan="2">` containing `All stations close for lunch`. Keep the `12:00` row header and the earlier schedule entries unchanged.

Run to see the message across the Day and Station columns, then Submit. Count occupied column slots rather than only counting cell tags.
