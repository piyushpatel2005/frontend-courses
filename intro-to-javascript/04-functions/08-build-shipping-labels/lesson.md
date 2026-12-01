---
title: "Combine default parameters and fee helpers"
slug: build-shipping-labels
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "The community delivery desk needs a label from a package code, its weight, and an optional service. You will build the base fee first, then the label, then the express surcharge."
seo_title: "Compose JavaScript Helpers with a Default Parameter"
seo_description: "The community delivery desk needs a label from a package code, its weight, and an optional service. You will build the base fee first, then the label, then the express surcharge."
seo_keywords: [javascript, "exercise shipping labels", programming exercise]
hints:
  - 'Keep `shippingFee` numeric and include the weight-2 boundary in its cheaper bracket.'
  - 'Add both helper results inside `shippingLabel`; do not replace the base fee with the surcharge.'
---


The community delivery desk needs a label from a package code, its weight, and an optional service. You will build the base fee first, then the label, then the express surcharge.

`shippingFee(weight)` supplies the base fee. `shippingLabel(code, weight, service = "regular")` calls that helper and the supplied `expressExtra(service)` helper. The latter initially returns zero so you can finish regular labels before implementing express delivery.

A garden sign uses a similar composition with unrelated data:

```javascript run
function plotNumber(row) {
  return row + 10;
}
function gardenSign(name, row = 1) {
  return `${name} - plot ${plotNumber(row)}`;
}
console.log(gardenSign("Basil"));
console.log(gardenSign("Mint", 4));
```

Run prints `Basil - plot 11`, then `Mint - plot 14`. Omitting `row` uses 1 before the helper adds 10; the explicit row 4 is passed through instead.

The default belongs in the parameter list. The helper's return value belongs in the calculation or string that uses it. Keep fee calculations numeric until you insert the final fee into the label. Assume positive numeric package weights, measured in the same units as the cutoff, and either `"regular"` or `"express"` service in this exercise.

The cutoff belongs to the cheaper bracket: a weight of exactly 2 costs 4, while 2.5 costs 7. An express package adds 3 to whichever base fee applies; it does not replace that base fee with 3.

The starter already supplies `service = "regular"` in the label's parameter list. Keep that header and complete its body. The supplied `expressExtra` declaration appears below an earlier label call. Function declarations are available earlier in their enclosing scope, as the function-expression lesson explained, so you do not need to move that helper.

## Your Tasks

1. Implement `shippingFee(weight)`: return 4 for weights at most 2 and 7 for heavier packages.
2. Complete `shippingLabel(code, weight, service = "regular")` for regular delivery. Add `shippingFee(weight)` and `expressExtra(service)` for the fee, then return `<code>: <service> $<fee>`. Leave `expressExtra` returning zero for now.
3. Complete `expressExtra(service)` so express delivery adds 3 and regular delivery adds 0.
4. Log `Regular label: PK-8: regular $7` using `shippingLabel("PK-8", 3, "regular")`.

Edit `script.js`, then Run after each step. Keep the supplied probes. The regular labels need task 1; the express-label check needs tasks 1 and 2 as well as the surcharge helper. The final regular message needs tasks 1 and 2. These output checks cannot enforce helper calls or default-parameter syntax.
