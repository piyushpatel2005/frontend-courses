---
title: "Function scope and local variables"
slug: scope
order: 3
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Use the outer `siteName` inside your function."
  - "Create a local `sectionName` inside the function and return a combined string."
summary: "A page label can use a shared site name and a section name local to the function that builds it. Scope is the part of your program where a variable name is available."
seo_title: "JavaScript Function Scope: Shared and Local Variable Names"
seo_description: "A page label can use a shared site name and a section name local to the function that builds it. Scope is the part of your program where a variable name is available."
seo_keywords: javascript, scope, beginner javascript, programming practice
---


A page label can use a shared site name and a section name local to the function that builds it. **Scope** is the part of your program where a variable name is available.

```javascript run
const gardenName = "East Garden";
function describePlot() {
  const plotName = "Herbs";
  return `${gardenName}: ${plotName}`;
}
console.log(describePlot());
console.log(gardenName);
```

Run prints `East Garden: Herbs`, then `East Garden`. The function can read `gardenName` from its surrounding scope. Its local `plotName` is available only inside the function; trying to log `plotName` outside it would produce a `ReferenceError`. Returning the label gives the caller a value, not access to the local variable's name.

A `let` or `const` declared inside an `if` or loop block also stays inside that block. Here, keep `siteName` outside `buildLabel` and `sectionName` inside it. The probes check their observable results, not where you typed the declarations.

Try changing the outer `gardenName` to `"West Garden"`. Both output lines change to use that name, while the local `plotName` remains `"Herbs"`. The function reads the shared name; returning a combined string does not move the local declaration outside the function.

## Your Tasks

1. Set the outer `siteName` to `"Frontend Lab"`.
2. Complete `buildLabel()`: declare local `sectionName = "Variables"` and return `${siteName} - ${sectionName}`.
3. Log the returned value of `buildLabel()` on its own line.

The completed output is `Site: Frontend Lab`, then `Label: Frontend Lab - Variables`, then `Frontend Lab - Variables`. Only the last line comes from the log you add yourself.

Edit `script.js`, then Run after each step. Keep the supplied probes. Task 2 reads the site name from task 1, and task 3 uses the completed label. Submit checks output, not declaration locations; follow the scope requirements even if another implementation could print the same words.
