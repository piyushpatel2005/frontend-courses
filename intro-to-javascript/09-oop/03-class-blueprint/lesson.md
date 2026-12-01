---
title: "Create independent instances with shared methods"
slug: class-blueprint
order: 3
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Assign each constructor parameter to a property on `this`."
  - "Guard the subtraction with `this.entries > 0`."
  - "Compare both instances' `useEntry` properties with `WorkshopPass.prototype.useEntry` using `===` and `&&`."
summary: "Initialize separate pass state, guard entry consumption and compare shared prototype methods."
seo_title: "Create independent instances with shared methods | Introduction to JavaScript"
seo_description: "Create independent JavaScript class instances, stop counts at zero and compare their shared prototype method."
seo_keywords: javascript, classes, constructor, instance methods
---


A class describes how to create objects with the same methods but separate state. `new WorkshopPass("Mina", 2)` creates an instance and calls its `constructor` with those two arguments. Inside the constructor, `this` is that new instance.

Assignments such as `this.entries = entries` create an own property on each instance. The `useEntry` and `describe` methods live on `WorkshopPass.prototype`, which instances share. When JavaScript cannot find a property on an instance, it looks along its prototype chain. Sharing a method does not mean sharing Mina's entry count with Teo.

Follow `mina.useEntry()`: the shared method runs with Mina as `this`, so only Mina's own `entries` changes.

```javascript run
class WorkshopPass {
  constructor(holder, entries) {
    this.holder = holder;
    this.entries = entries;
  }
  useEntry() {
    if (this.entries > 0) this.entries -= 1;
  }
  describe() {
    return `${this.holder}: ${this.entries} entries`;
  }
}
const mina = new WorkshopPass("Mina", 2);
const teo = new WorkshopPass("Teo", 1);
mina.useEntry();
console.log(mina.describe());
console.log(teo.describe());
```


![After mina.useEntry()](instances-and-shared-prototype.svg)


## What to notice

In `script.js`, finish a smaller version of this pass before building a bank account in the next lesson. Keep each pass's `entries` on its own instance.

Shared code and shared state are different. Both passes can find the same prototype function while that function updates only the receiver's own entry count.

After the example uses one of Mina's two entries, it prints:

```text
Mina: 1 entries
Teo: 1 entries
```

The exercise probe below calls Mina three times instead, so its final count is zero. The different counts reflect different call histories, not different sharing rules.

Use `typeof value === "function"` to check that a method exists. Compare function references without `()`; calling a method compares its return value instead. Join the three comparisons with `&&`. This check is independent of the constructor and entry update, but task 2 needs task 1's initial state.

## Your Tasks

1. In the constructor, store `holder` and `entries` on `this`. The initial descriptions should log `Mina: 2 entries` and `Teo: 1 entries`.
2. In `useEntry()`, subtract one entry only when the current pass has any left. After two calls on Mina, log `Mina: 0 entries` and `Teo: 1 entries`; a third call must leave Mina at zero.
3. Replace `false` in `sharedMethod` with a comparison: `WorkshopPass.prototype.useEntry` must be a function, and both passes' `useEntry` properties must equal that same function. The supplied log should report `shared method: true`.

Run to inspect the logs, then Submit. Leave the supplied probes in place. The grader checks output, so it cannot prove that the printed result came from a genuine prototype comparison.
