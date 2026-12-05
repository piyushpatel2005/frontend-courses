---
title: "Span table rows with rowspan"
slug: "table-rowspan"
order: 5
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

The `colspan` merges two columns. The `rowspan="2"` extends a cell down through two rows. This is like a vertical rows merge operation.

```html
<table>
  <caption>Room bookings</caption>
  <thead>
    <tr>
      <th scope="col">Time</th>
      <th scope="col">Room</th>
      <th scope="col">Activity</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">09:00</th>
      <td rowspan="2">Room A</td>
      <td>Reading</td>
    </tr>
    <tr>
      <th scope="row">10:00</th>
      <td>Writing</td>
    </tr>
    <tr>
      <th scope="row">11:00</th>
      <td>Room B</td>
      <td>Drawing</td>
    </tr>
  </tbody>
</table>
```

Room A occupies the middle slot in the first two rows. In the second row, Writing goes into the *Activity* column because the Room slot is already occupied. The third row needs its own room cell again: the span has ended.

## Exercise

This schedule in the provided code has two Saturday entries followed by one Sunday entry.

1. Give the first `Saturday` data cell `rowspan="2"` and remove the second `Saturday` cell.

**Run** to check the output and then **Submit**. 