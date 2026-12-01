---
title: "Update an object through its method receiver"
slug: object-behavior
order: 1
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use an object method and this to update the state of the object receiving a call."
seo_title: "Update an object through its method receiver | Introduction to JavaScript"
seo_description: "Use an object method and this to update the state of the object receiving a call."
seo_keywords: javascript, object methods, this, receiver, coding practice
hints:
  - "Use `this.litres` inside `addWater(amount)` rather than the outer `tank` variable."
  - "Update the existing quantity with `+=`; do not replace it with the amount."
---

The previous section passed data into functions. An object can instead keep related state and operations together. A function stored on an object is a **method**. Inside an object literal, write `methodName(parameters) { ... }` alongside its data properties, separating entries with commas.

In `notebook.addPages(3)`, `notebook` is the receiver: the object before the dot. Inside this regular method, `this` refers to that receiver, so `this.pages` reads and updates its page count. The parameter `count` receives 3. Defining the method does not run it; the call does.

Keep the receiver when calling a method. Taking the method out into a variable and calling it on its own does not preserve the notebook as `this`. An arrow function also does not get its own `this` from a method call; use the method syntax shown here.

This method deliberately changes its receiver. That differs from the pure transformations in the previous section. The object can still be declared with `const`: its properties may change even though the variable keeps the same object.

```javascript run
const notebook = {
  label: "Field notes",
  pages: 4,
  addPages(count) {
    this.pages += count;
  },
};
console.log(`${notebook.label}: ${notebook.pages}`);
notebook.addPages(3);
console.log(`${notebook.label}: ${notebook.pages}`);
```

Edit the numbered TODO in `script.js`. Keep the supplied probe in place. Run to inspect its results, then Submit. These output checks provide behavioral feedback; they cannot prove which technique you used.

The second object borrows the same function, not the first object's storage. Calling that function as the second object's method must change the second quantity only.

The notebook example prints:

```text
Field notes: 4
Field notes: 7
```

The task probe expects quantities `[8,8,22,8]`: the first tank gains three, a zero addition leaves it alone, and the borrowed method adds two to the other object's twenty.

## Your Tasks

1. Complete `tank.addWater(amount)` so each call adds `amount` to the receiver's `litres`. The supplied probe also calls the same method through another object.
