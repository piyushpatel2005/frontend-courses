---
title: "Group Loan Table Columns"
slug: "group-loan-table-columns"
order: 10
language: "html"
lesson_type: "coding"
summary: "Group three columns of an existing accessible table."
seo_title: "Group Loan Table Columns | Introduction to HTML"
seo_description: "Practice placing colgroup before thead and spanning two day columns."
seo_keywords: ["HTML colgroup practice", "col span", "table headers"]
runtime: "srcdoc"
---

The tool library already has a captioned loan table with real row and column headers. The previous stock table grouped its three column slots. Add that structure here without replacing the headers or the data.

For a two-column table, `<colgroup><col><col></colgroup>` describes each column separately. Here, the second descriptor must cover two day columns.

## Exercise

Edit `index.html`. Keep the supplied caption, headers, and data rows unchanged; they are setup rather than separate tasks.

1. Add exactly one `<colgroup>` immediately after the caption and before `<thead>`.
2. Put two `<col>` elements in that group: one for Tool, then one with `span="2"` for the two day columns.

Run to confirm the loan counts still read the same. Submit checks the structure, not a color change.
