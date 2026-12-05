---
title: "Span table columns with colspan"
slug: "table-colspan"
order: 4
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

In the provided code, we have three columns. An announcement can apply across the Day and Service columns rather than belong to either one separately. The `colspan="2"` makes one cell occupy two column slots in the same row. This is similar to how Merge Cells work in a spreadsheet software.

```html
<table>
  <caption>Room availability</caption>
  <thead>
    <tr>
      <th scope="col">Time</th>
      <th scope="col">Room A</th>
      <th scope="col">Room B</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">09:00</th>
      <td>Open</td>
      <td>Open</td>
    </tr>
    <tr>
      <th scope="row">10:00</th>
      <td colspan="2">Closed for cleaning</td>
    </tr>
  </tbody>
</table>
```

At 10:00, the time cell takes one slot and the message takes two cells as it has `colspan="2"`. That still fills three columns of the above table. If you want to see above table in action, you could copy the code into the `index.html` file and check the output. Once you've seen how it looks, you can reset the code to finish your task below.

## Exercise

In `index.html`, the first two schedule entries and their headers are complete. The last row already has its `12:00` time header, but the announcement is split between two data cells.

1. In the last row, replace the two data cells with one `<td colspan="2">` containing `Cafe closed for lunch` as the content. Keep the `12:00` row header and the earlier schedule entries unchanged.

**Run** to see the message across the Day and Service columns, then click **Submit**. 
