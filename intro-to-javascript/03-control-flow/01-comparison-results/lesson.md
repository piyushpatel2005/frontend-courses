---
title: "Comparisons and strict equality"
slug: comparison-results
order: 1
language: javascript
runtime: pyodide
lesson_type: coding
summary: Compare values without automatic type conversion before choosing a branch.
seo_title: Comparisons and strict equality | Introduction to JavaScript
seo_description: Compare values without automatic type conversion before choosing a branch.
seo_keywords: [javascript, comparison results, beginner programming]
hints:
  - 'Use `>=` when an exact capacity match counts as full.'
  - 'Compare the original text and number before converting the text for the final comparison.'
---


Your earlier calculations produced numbers. A comparison produces a boolean instead, so a program can decide what to do next.

| Operator | Meaning |
| --- | --- |
| `===` / `!==` | Equal / not equal without type conversion |
| `>` / `<` | Greater / less than |
| `>=` / `<=` | Include the boundary value |

`=` assigns a value. `===` compares two values. Mixing them changes the program instead of asking a question.

```javascript run
const arrived = 6;
const limit = 6;
console.log(arrived < limit);
console.log(arrived <= limit);
console.log("6" === arrived);
console.log(Number("6") === arrived);
```

Run prints `false`, `true`, `false`, then `true`. Six is not less than six, but it is less than or equal to six. The string `"6"` differs from the number `6`; converting it with `Number` makes the final strict comparison true.

Strict equality keeps a text ID distinct from a numeric ID. The older `==` operator may convert types, so `"6" == 6` is true. Use `===` as your default and convert deliberately when conversion is intended. For numeric thresholds, compare numeric values; two strings such as `"12"` and `"3"` compare by text order rather than by their numeric size.

The supplied values describe a workshop and a scanned count. Check the exact capacity boundary before writing branches.

Edit the temporary boolean values in `script.js`, not the supplied inputs. Leave the supplied probes in place; they use template interpolation from the previous module. Run after each change and Submit to check the ordered tasks. Each comparison is independent. The checks inspect Console output, not the comparison operators in your source.

## Your Tasks

1. Set `isFull` to whether `booked` is at least `capacity`.
2. Compare `scanText` and `booked` with `===` in `sameValue`.
3. Compare `Number(scanText)` and `booked` with `===` in `sameCount`.

The completed logs should be `Step 1: true`, `Step 2: false`, and `Step 3: true`. The first includes a fully booked workshop; the other two distinguish matching printed digits from matching types and values.
