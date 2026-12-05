---
title: "Table Column Groups"
slug: "table-column-groups"
order: 6
language: "html"
lesson_type: "coding"
summary: "Set a column descriptor to cover two numeric columns."
seo_title: "Table Column Groups | Introduction to HTML"
seo_description: "Set a column descriptor to cover two numeric columns."
seo_keywords: ["HTML", "table column groups", "HTML practice"]
runtime: "srcdoc"
---

The code in the editor includes a stock table has three columns: Shelf, Pastries, and Coffee. A `<colgroup>` describes column slots before the row groups. Each `<col>` claims one slot unless `span` attribute expands it. This can be useful for applying styles to specific column groups in a different way.

```html
<table>
  <caption>Spare parts by shelf</caption>
  <colgroup>
    <col>
    <col span="2">
  </colgroup>
  <thead>
    <tr>
      <th scope="col">Shelf</th>
      <th scope="col">Screws</th>
      <th scope="col">Bulbs</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">A</th>
      <td>12</td>
      <td>4</td>
    </tr>
    <tr>
      <th scope="row">B</th>
      <td>8</td>
      <td>6</td>
    </tr>
  </tbody>
</table>
```

The diagram shows the completed two-column span.

![A table with column groups](table-column-slots.svg)

The `<colgroup>` describes columns in a table as a group. You can place it after the caption and before the table's row groups. Each `<col>` describes one column slot by default and `span` attribute lets one `<col>` cover multiple slots. 

Here, the first `col` covers Shelf, and `<col span="2">` covers both Screws and Bulbs. 

The code in editor's `style` element targets the first and second `col` in the group to give their columns different background colors. Since the second `col` spans two slots, both numeric columns share its color. The group defines which columns a style applies to; the CSS makes that styling visible.

## Exercise

1. Change only the second `<col>` to have `span="2"` attribute so it describes both numeric columns.

**Run** to see the shelf and numeric columns have different background colors. Click **Submit** checks your solution.
