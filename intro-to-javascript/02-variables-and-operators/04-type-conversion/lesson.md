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

A quoted price is a string, even when it contains only digits. With two numbers, `+` adds. When one of the two values is a string, `+` joins text instead.

`Number(deliveryText)` calls JavaScript's built-in conversion function. Put the value to convert inside its parentheses. A function's **return value** is the result its call produces.

For valid numeric text, this return value is a number you can store in a new variable. The call does not change the original string.

```javascript run
const deliveryText = "8";
console.log(deliveryText + 2);
const delivery = Number(deliveryText);
console.log(delivery, typeof delivery);
console.log(delivery + 2);
```

The first log prints `82`: the string `"8"` is joined to the text form of `2`. The next line is `8 number`, showing the converted value and its type. The final line is `10`, because that addition now uses two numbers.

Convert before adding, not after joining. `Number("8" + 2)` produces `82`, because the text has already been joined by the time `Number` receives it. By then, conversion cannot recover the intended addition.

`Number("abc")` produces `NaN`, short for "not a number": a result that cannot represent the intended quantity. An empty string converts to `0`. Conversion alone does not establish whether unknown input is suitable for your calculation. This exercise supplies valid numeric text.

## Your Task

The price string and the Console checkpoints in `script.js` are supplied. Keep them unchanged.

1. Replace the temporary `0` assigned to `price` with `Number(priceStr)`. The checkpoints should show `price: 29 number` and `with fee: 32`.

The fee addition is supplied to show how the converted value behaves. Submit verifies the result, not the exact conversion syntax.
