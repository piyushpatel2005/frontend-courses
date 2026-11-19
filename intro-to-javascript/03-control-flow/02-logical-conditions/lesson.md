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

The AND condition fails because the gate is closed. The OR condition succeeds because one operand is true. NOT turns the closed gate's `false` into `true`.

`&&` and `||` stop as soon as the result can be decided; this is called **short-circuiting**. AND skips its right operand when the left is falsy. OR skips its right operand when the left is truthy. With nonboolean operands, these operators return one of those operands rather than converting it to a boolean. For example, `0 || 8` returns `8`. Use the previous module's `??` when only a missing value should trigger a fallback.

## Your Tasks

In `script.js`, replace the temporary booleans at the numbered TODOs. Keep the inputs and logs unchanged.

1. Set `canEnter` using `hasTicket && doorOpen`.
2. Set `canAsk` using `helpDeskOpen || volunteerPresent`.
3. Set `doorClosed` using `!doorOpen`.

These conditions are independent. Run to inspect their values, then Submit. Checks verify output, not the operators you chose.
