---
title: "Read nested arrays by row and column"
slug: multidimensional-arrays
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Access elements with two indices: `matrix[row][col]`."
  - "Use nested for loops to iterate all rows and columns."
  - "The diagonal elements have the same row and column index: `matrix[i][i]`."
summary: "A seating chart has rows and columns. An array can contain other arrays; `matrix[row][column]` reads the outer row first, then a value inside that row."
seo_title: "JavaScript Nested Arrays: Row, Column and Diagonal Reads"
seo_description: "A seating chart has rows and columns. An array can contain other arrays; `matrix[row][column]` reads the outer row first, then a value inside that row."
seo_keywords: javascript, multidimensional arrays, beginner javascript, programming practice
---


A seating chart has rows and columns. An array can contain other arrays; `matrix[row][column]` reads the outer row first, then a value inside that row.

```javascript run
const seats = [
  ["A1", "A2"],
  ["B1", "B2"],
];
console.log(seats[1]);
console.log(seats[1][0]);
for (const row of seats) {
  for (const seat of row) console.log(seat);
}
```

The Console shows `B1,B2`, then `B1`, followed by `A1`, `A2`, `B1`, and `B2` on separate lines. In this Console, logging the row displays its items separated by commas. The next call selects one item from that row. The outer loop visits rows and the inner loop visits each row's values. Rows need not have equal lengths, so using each row's own values avoids assuming a rectangular shape.

For a square grid, the **main diagonal** runs from top left to bottom right. Its row and column indices match: `[0][0]`, `[1][1]`, and so on. Build a result array and push one diagonal value per row. An empty grid contributes no values and should return an empty diagonal.

Each bracket operation is a separate read: `seats[1]` must first provide a row before `[0]` can read a value inside it. Reading beyond the outer array gives `undefined`, which is not a row you can index again. Use the supplied valid row positions here.

Your sum helper accepts any array of numeric rows; the diagonal helper receives square grids only.

For the sum, an empty row contributes zero values and the outer loop continues to the next row. For the diagonal, use row indices: a `for...of` row value is an array, not the numeric index needed for `matrix[i][i]`.

## Your Tasks

1. Implement `matrixSum(matrix)` with nested loops to total every number, including in different-sized or empty grids.
2. Implement `diagonal(matrix)` to return the main diagonal of a square grid: take `matrix[i][i]` for each row index.

Edit the marked function bodies in `script.js`, then Run after each step. The two helpers are checked separately; neither needs the other to be complete. Keep the supplied probes. Their `join(",")` calls display each diagonal as text, while the empty-grid check displays its length. Submit checks the numbered tasks in order.
