---
title: "Converting text to numbers"
slug: type-conversion
order: 4
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "`Number(priceStr)` returns a numeric value without changing `priceStr`."
summary: "Convert numeric text before using addition."
seo_title: "Convert strings with Number | Introduction to JavaScript"
seo_description: "Convert numeric text with Number and inspect its type before doing arithmetic."
seo_keywords: javascript, Number, type conversion, numeric strings
---

A quoted price is a string, even when it contains only digits. With two numbers, `+` adds. When one operand is a string, `+` joins text instead.

```javascript run
const deliveryText = "8";
console.log(deliveryText + 2);
const delivery = Number(deliveryText);
console.log(delivery, typeof delivery);
console.log(delivery + 2);
```

`Number(deliveryText)` calls JavaScript's built-in conversion function. Put the value to convert inside its parentheses. The call returns a number that you can store in a new variable. It does not change the original string.

The first log joins the digit text. After conversion, the addition uses numbers. `typeof` makes the distinction visible even when the digits themselves look the same.

`Number("abc")` returns `NaN`, meaning “not a number.” An empty string converts to `0`. Conversion alone does not establish whether unknown input is suitable for your calculation. This exercise supplies valid numeric text.

## Your Task

The price string and the Console checkpoints in `script.js` are supplied. Keep them unchanged.

1. Replace the temporary `0` assigned to `price` with `Number(priceStr)`. The checkpoints should show `price: 29 number` and `with fee: 32`.

The fee addition is supplied to show how the converted value behaves. Submit verifies the result, not the exact conversion syntax.
