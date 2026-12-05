---
title: "HTML table rows and cells"
slug: "html-tables"
order: 1
language: "html"
summary: "Complete a cafe hours row and add another using HTML tr and td elements in a supplied table."
seo_title: "HTML table rows and cells | Introduction to HTML"
seo_description: "Complete a cafe hours row and add another using HTML tr and td elements in a supplied table."
seo_keywords: ["HTML table rows", "tr and td", "beginner HTML tables"]
validationRules: []
hints: ["Put each `<td>` inside its row’s `<tr>`.", "Keep the order `Day`, `Opens`, `Closes` in both rows."]
lesson_type: "coding"
runtime: "srcdoc"
---

You can use tables to display data in rows and columns. This structure is useful for information that has a relationship between values. The table is constructed with `table` tags and each row is defined using `tr` tags. In each row, you can use `td` tags to define individual cells that hold data.

## Create a Table

Below table uses `<table>` tag and contains two rows. Inside each row, you can see three cells corresponding to three `td` elements. 

```html
<table>
  <tr>
    <td>Monday</td>
    <td>09:00</td>
    <td>Reading room</td>
  </tr>
  <tr>
    <td>Tuesday</td>
    <td>14:00</td>
    <td>Study room</td>
  </tr>
</table>
```

Each example row has three cells: day, time, and room. Closing the first `</tr>` before opening the second keeps the entries on separate rows. A line break in your source does not create a new table row; the tags do that.

## Define a Table Header

Next, you also need heading for your table. You can use the `th` tag to define a header cell in a table. The `th` element is used to create a header for a column or row. It is typically displayed in bold and centered by default.

```html
<table>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Opens</th>
      <th scope="col">Closes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Saturday</td>
      <td>8:00 AM</td>
      <td>4:00 PM</td>
    </tr>
    <tr>
      <td>Sunday</td>
      <td>9:00 AM</td>
      <td>3:00 PM</td>
    </tr>
  </tbody>
</table>
```

You could also use `scope="row"` for row headers, but this table has no row headers. 

##  `thead` and `tbody` Tags

The `<thead>` and `<tbody>` tags are used to group the table header and table body, respectively. The `thead` tag contains the column headers using `th` tags, while the `tbody` tag contains the actual data rows with the help of `tr` tags. This separation helps with styling and accessibility.

With `thead` and `tbody` our table is now structured and ready for data entry.

```html
<table>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Opens</th>
      <th scope="col">Closes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Saturday</td>
      <td>8:00 AM</td>
      <td>4:00 PM</td>
    </tr>
    <tr>
      <td>Sunday</td>
      <td>9:00 AM</td>
      <td>3:00 PM</td>
    </tr>
  </tbody>
</table>
```

Your starter supplies a table with column labels, including their header attributes. It also supplies the `thead` and `tbody` wrappers. Leave that setup in place; the next lessons explain the labels and groups. Here you only work with rows and data cells inside `tbody`. These cafe hours use the column order **Day, Opens, Closes**.

## Exercise

Your starter supplies a table with column labels, including their header attributes. It also supplies the `thead` and `tbody` wrappers. Here you will work with rows and data cells inside `tbody` element. These cafe hours use the column order **Day, Opens, Closes**.
Edit `index.html` inside the supplied table.

1. Finish the existing Saturday row by adding a third `td` containing `4:00 PM` after its opening time cell.
2. After that row, add one `tr` with three `td` cells in order: `Sunday`, `9:00 AM`, and `3:00 PM`.

**Run** after these edits. The closing time should sit under Closes, not in a new row. Then **Submit** to check your work. 

The table has no drawn borders yet; borders are a styling choice, not what makes the cells a table.
