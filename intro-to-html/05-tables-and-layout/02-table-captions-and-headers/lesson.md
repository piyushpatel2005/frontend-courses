---
title: "Table captions and header relationships"
slug: "table-captions-and-headers"
order: 2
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

Rows and cells arrange the schedule, but their labels also need meaning. A `<td>` tag holds data. A `<th>` tag identifies a header for each column or row.

- `scope="col"` labels a column below the header.
- `scope="row"` labels the other cells in the same row.

# Adding `caption` to a Table

A `caption` tag gives the whole table a visible name. This is also useful for screen readers and SEO purpose.You can put it directly inside `<table>`, before any rows or row groups. The caption identifies a particular table with meaningful text.

```html
<table>
  <caption>Workshop places</caption>
  <tr>
    <th scope="col">Workshop</th>
    <th scope="col">Places</th>
  </tr>
  <tr>
    <th scope="row">Pottery</th>
    <td>8</td>
  </tr>
  <tr>
    <th scope="row">Painting</th>
    <td>6</td>
  </tr>
</table>
```

In above example, *Places* labels the numeric column. *Pottery* labels the row containing 8. The *caption* names the complete set of data.

## Exercise

The schedule entries are supplied in `index.html`.

1. Add `<caption>Two-day cafe hours</caption>` as the first element inside the `table`.
2. Change the first row’s `Time`, `Day`, and `Service` cells to `<th scope="col">`, keeping their order and text.
3. Change the `10:00` and `11:00` cells to `<th scope="row">`. Keep the day and station cells as `<td>`.

**Run** to read the caption and headers, then **Submit**. 
