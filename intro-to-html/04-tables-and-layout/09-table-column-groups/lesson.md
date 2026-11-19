---
title: "Table Column Groups"
slug: "table-column-groups"
order: 9
language: "html"
lesson_type: "coding"
summary: "Set a column descriptor to cover two numeric columns."
seo_title: "Table Column Groups | Introduction to HTML"
seo_description: "Set a column descriptor to cover two numeric columns."
seo_keywords: ["HTML", "table column groups", "HTML practice"]
runtime: "srcdoc"
---

The supplied stock table has three columns: Shelf, Screws, and Bulbs. Unlike a row, a column is spread across several rows. `<colgroup>` describes column slots before the row groups; each `<col>` claims one slot unless `span` says otherwise.

```html
<caption>Spare parts by shelf</caption>
<colgroup><col><col span="2"></colgroup>
<thead>...</thead>
```

The diagram shows the completed two-column span, not the starter’s current setting.

![A table's three column slots: one col for shelf and one col spanning screws and bulbs.](table-column-slots.svg)

The first `<col>` covers Shelf; the next covers two columns. Count slots, not row cells. The preview looks much the same because column grouping alone adds no visible styling. It also does **not** label cells for screen readers: keep `<th scope="col">` and `<th scope="row">` for header relationships. Column groups become useful when styling or annotating whole columns later in CSS.

## Exercise

The starter already has a column group after its caption. Edit `index.html`.

1. Change the second `<col>` to `span="2"` so it describes both numeric columns. The first col continues to describe Shelf.

Run to confirm the data remains unchanged. Submit checks the column slots, which need not look different without CSS.
