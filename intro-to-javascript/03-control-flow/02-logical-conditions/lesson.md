---
title: "Combining boolean conditions"
slug: logical-conditions
order: 2
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Combine boolean values with logical AND, OR, and NOT."
seo_title: "JavaScript logical conditions | Introduction to JavaScript"
seo_description: "Use &&, ||, and ! to combine or reverse boolean conditions before writing branches."
seo_keywords: javascript, logical operators, boolean conditions
hints:
  - "For booleans, `&&` needs both operands to be true."
  - "For booleans, `||` needs at least one operand to be true."
  - "`!` reverses a boolean value."
---

One comparison may not be enough. A guest can enter only when a ticket is valid **and** the door is open. For boolean operands, `&&` returns `true` only when both are `true`. `||` returns `true` when at least one is `true`. `!` reverses a boolean.

```javascript run
const hasPass = true;
const gateOpen = false;
console.log(hasPass && gateOpen);
console.log(hasPass || gateOpen);
console.log(!gateOpen);
```

Run prints `false`, `true`, then `true`. The AND condition is false because the gate is closed. The OR condition is true because one input is true. NOT turns the closed gate's `false` into `true`. A false condition is a normal result, not a JavaScript error.

`&&` and `||` stop as soon as the result can be decided; this is called **short-circuiting**. AND skips its right operand when the left is falsy. OR skips its right operand when the left is truthy. With nonboolean operands, these operators return one of those operands rather than converting it to a boolean. For example, `0 || 8` returns `8`. Use the previous module's `??` when only a missing value should trigger a fallback.

Compare `0 || 8` with `0 ?? 8`: the first gives `8`, while the second keeps `0`. Zero is falsy but is not missing. Keep the admission conditions boolean so this fallback behavior does not obscure the AND/OR rules you are practicing.

## Your Tasks

In `script.js`, replace the temporary booleans at the numbered TODOs. Keep the inputs and logs unchanged.

1. Set `canEnter` using `hasTicket && doorOpen`.
2. Set `canAsk` using `helpDeskOpen || volunteerPresent`.
3. Set `doorClosed` using `!doorOpen`.

These conditions are independent. Run to inspect their values, then Submit. Checks verify output, not the operators you chose.

The completed lines should be `Step 1: false`, `Step 2: true`, and `Step 3: true`. The closed door blocks entry even though a ticket is present; either source of help is enough for the second rule.
