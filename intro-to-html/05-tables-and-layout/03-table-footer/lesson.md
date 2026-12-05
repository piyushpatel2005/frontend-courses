---
title: "Table Footer"
slug: "table-footer"
order: 3
language: "html"
summary: "Separate HTML table headings, entries, and a summary with thead, tbody, and tfoot."
seo_title: "Table Footer | Introduction to HTML"
seo_description: "Separate HTML table headings, entries, and a summary with thead, tbody, and tfoot."
seo_keywords: ["HTML thead", "HTML tbody", "HTML tfoot", "table footer", "HTML table structure"]
validationRules: []
hints: ["Put `<thead>` before `<tbody>`, not inside it.", "Put the summary’s `<tr>` inside `<tfoot>`."]
lesson_type: "coding"
runtime: "srcdoc"
---

You've seen the use of the `thead` for table headers and `tbody` for the table content. You could also use `tfoot` to keep the summary of the table in the footer. These groups make the structure of the table easier to read and style. 

```html
<table>
  <caption>Workshop places</caption>
  <thead>
    <tr>
      <th scope="col">Workshop</th>
      <th scope="col">Places</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Pottery</th>
      <td>8</td>
    </tr>
    <tr>
      <th scope="row">Painting</th>
      <td>6</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>14</td>
    </tr>
  </tfoot>
</table>
```

The three groups (`thead`, `tbody`, `tfoot`) are siblings directly inside the `table` element.

The given code includes `style` tag which applies border around each table cell, caption and around the table. Don't worry about that border as you will learn about styling tables in the CSS course.

## Exercise

The caption, scoped headers, and two schedule entries are supplied in `index.html`. The heading row currently sits inside `tbody` with the entries.

1. Move the first row containing `Day`, `Opens`, `Closes` into one `thead` below `caption` element..
2. After `tbody` element, add `tfoot` containing a single summary row: `<th scope="row">Total</th>`, then `<td>2 days</td>` and `<td>2 sessions</td>`.

Run and read down the table. Its grouping is explicit even without a different color or border. Submit after either task; the heading group does not depend on a finished footer.
