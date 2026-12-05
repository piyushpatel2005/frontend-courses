---
title: "Create a complete HTML table"
slug: "assemble-a-table"
order: 7
language: "html"
lesson_type: "coding"
runtime: "srcdoc"
summary: "Build a marks table with a caption, column and row headers, and subject totals."
seo_title: "Create a Complete HTML Table | Introduction to HTML"
seo_description: "Practice nesting HTML table captions, row groups, rows, and cells with a student marks table."
seo_keywords: ["HTML tables", "table structure", "thead", "tbody", "tfoot"]
---

So, you've learned about HTML tables one tag at a time. In this lesson, you will put them all together to create a complete HTML table.

## Read the nesting from the outside in

For a brief review, let's see the overall structure of the table.
- The `table` tag contains the `caption` tag to include overall information about the table data.
- Next, you also have table divided into header, body and footer using `thead`, `tbody` and `tfoot` tags.
- Inside each of these three sections of the table, you could have `tr` to represent a row of the table. 
- Inside each table row `tr`, you can have either `th` to represent the heading for the column or row and you may also have data columns reprsented using `td` tags.
- Next, you can use `tfoot` tag to summarize the rows.

![HTML Table structure](table-structure.svg "HTML Table Structure")

Now, it's your turn to use this knowledge and build a complete HTML table.

## Exercise

In this exercise, you will build a table for two students. You will create a table with below information.

| Student | Maths | English | Science |
| --- | --- | --- | --- |
| Maya | 82 | 91 | 88 |
| Noah | 86 | 82 | 87 |
| Total | 168 | 173 | 175 |

The starter code includes border and spacing styles so you can see the cell boundaries without writing any CSS.

1. Add a `table` below the heading `h1`.
2. Inside the `table`, add a `caption` with the text `Student Marks`.
3. After the caption, add a `thead` with one table row `tr`. Put four `<th scope="col">` cells in that row: `Student`, `Maths`, `English`, and `Science`.
4. After the head, add a `tbody` with a row (`tr`) for *Maya*. Put `Maya` in a `<th scope="row">`, then add one `<td>` for each of her three subject marks based on above table.
5. Add a second table row (`tr`) inside the same `tbody`. Put `Noah` in a `<th scope="row">`, then add his three marks in `<td>` cells based on above table.
6. After the closing `</tbody>` tag, add a `tfoot` with one `<tr>`. Put `Total` in a `<th scope="row">`, then add the three subject totals in `<td>` cells.

Press **Run** to check that each mark sits below the correct subject heading. Press **Submit** to check the rendered structure. 
