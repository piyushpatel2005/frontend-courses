---
title: "Table row groups and summaries"
slug: "table-row-groups"
order: 4
language: "html"
summary: "Separate HTML table headings, entries, and a summary with thead, tbody, and tfoot."
seo_title: "Table row groups and summaries | Introduction to HTML"
seo_description: "Separate HTML table headings, entries, and a summary with thead, tbody, and tfoot."
seo_keywords: ["HTML thead", "HTML tbody", "HTML tfoot", "table row groups"]
validationRules: []
hints: ["Put `<thead>` before `<tbody>`, not inside it.", "Put the summary’s `<tr>` inside `<tfoot>`."]
lesson_type: "coding"
runtime: "srcdoc"
---

Headers identify cells. Row groups organize whole rows: `<thead>` holds the heading rows, `<tbody>` holds the repeated entries, and `<tfoot>` can hold a summary. These groups make the structure easier to read and style; they do not replace the `<th>` headers or their `scope` attributes.

```html
<table>
  <caption>Workshop places</caption>
  <thead>
    <tr><th scope="col">Workshop</th><th scope="col">Places</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Pottery</th><td>8</td></tr>
    <tr><th scope="row">Painting</th><td>6</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>14</td></tr>
  </tfoot>
</table>
```

The three groups are siblings directly inside the table. Each contains rows; each row contains cells. The footer summarizes the entries rather than adding another workshop.

You may see `tbody` in browser tools even when you did not write it: the HTML parser inserts it around ordinary table rows. Writing it explicitly makes the intended grouping clear. This starter supplies that wrapper, so adding an already-present `tbody` is not an exercise task.

## Exercise

The caption, scoped headers, and two schedule entries are supplied in `index.html`. The heading row currently sits inside `tbody` with the entries.

1. Move the `Time`, `Day`, `Station` header row into one `<thead>` between the caption and `tbody`. Leave only the two schedule entries in the existing `tbody`.
2. After `tbody`, add one `<tfoot>` containing a single summary row: `<th scope="row">Total</th>`, then `<td>2 days</td>` and `<td>2 sessions</td>`.

Run and read down the table. Its grouping is explicit even without a different color or border. Submit after either task; the heading group does not depend on a finished footer.
