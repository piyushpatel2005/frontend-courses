---
title: "HTML table rows and cells"
slug: "html-tables"
order: 2
language: "html"
summary: "Complete a schedule row and add another using HTML tr and td elements in a supplied table."
seo_title: "HTML table rows and cells | Introduction to HTML"
seo_description: "Complete a schedule row and add another using HTML tr and td elements in a supplied table."
seo_keywords: ["HTML table rows", "tr and td", "beginner HTML tables"]
validationRules: []
hints: ["Put each `<td>` inside its row’s `<tr>`.", "Keep the order `Time`, `Day`, `Station` in both rows."]
lesson_type: "coding"
runtime: "srcdoc"
---

A schedule has related values in rows and columns. A list can name the activities, but a table lets you compare the same detail across several entries. Use tables for data such as schedules, price lists, and comparisons, not to position page sections. CSS handles page layout.

A `<table>` contains rows. Each `<tr>` starts a row; each `<td>` contains one ordinary data value. Cells appear in the order you write them.

```html
<table>
  <tr><td>Monday</td><td>09:00</td><td>Reading room</td></tr>
  <tr><td>Tuesday</td><td>14:00</td><td>Study room</td></tr>
</table>
```

Each example row has three cells: day, time, and room. Closing the first `</tr>` before opening the second keeps the entries on separate rows. A line break in your source does not create a new table row; the tags do that.

Your starter supplies a table with column labels, including their header attributes. It also supplies the `thead` and `tbody` wrappers. Leave that setup in place; the next lessons explain the labels and groups. Here you only work with rows and data cells inside `tbody`. This schedule uses a different column order from the example: **Time, Day, Station**.

## Exercise

Edit `index.html` inside the supplied table.

1. Finish the existing `10:00` Saturday row by adding a third `<td>` containing `Bike repair` after its day cell.
2. After that row, add one `<tr>` with three `<td>` cells in order: `11:00`, `Sunday`, and `Book mending`.

Run after each edit. The station should sit under Station, not in a new row. Then Submit to check your work. The table has no drawn borders yet; borders are a styling choice, not what makes the cells a table.
