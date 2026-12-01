---
title: "Initialize object state and update it with methods"
slug: oop-introduction
order: 2
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Replace the temporary `brand` and `speed` values in `car`."
  - "Inside `accelerate(amount)`, update `this.speed` by adding `amount`."
summary: "Combine object properties and a method to update and report a car's speed."
seo_title: "Initialize object state and update it with methods | Introduction to JavaScript"
seo_description: "Combine object properties and a method to update and report a car's speed."
seo_keywords: javascript, object state, methods, this, object oriented programming
---

The tank method updated data on its receiver. Give a car its starting data, then complete a method that changes its speed. Grouping state and behavior in objects is the basic idea of object-oriented programming, often shortened to OOP.

Use `this.speed` inside `accelerate(amount)` so the method updates the object that received the call. The supplied `car.accelerate(20)` provides 20 as `amount`. Use the parameter instead of adding a fixed 20 inside the method; a later call asks for a different increase.

```javascript run
const thermostat = {
  temperature: 20,
  raise(degrees) {
    this.temperature += degrees;
  },
};
thermostat.raise(2);
console.log(thermostat.temperature);
```

Edit the numbered TODOs in `script.js`, then Run to inspect the supplied checkpoints. Submit to check the tasks in order. Keep the supplied probes. The acceleration check needs the starting speed from task 2; the summary needs all three earlier changes. These output checks cannot prove that you used a method rather than printing fixed answers.

The summary is a snapshot after the first acceleration. The later five-unit probe is a separate observation; it should not change which speed you log at TODO 4.

The separate thermostat example prints `22`: its method adds two to that receiver's starting temperature of 20.

After tasks 1 and 2, the first two checks can pass while acceleration is unfinished. The final summary still uses speed 100, before the later probe temporarily changes it to 105.

## Your Tasks

1. Replace the temporary `car.brand` value with `"Roadster"`.
2. Set its starting `speed` to 80.
3. Complete `accelerate(amount)` so it adds `amount` to `this.speed`.
4. At TODO 4, log the current brand and speed as `Roadster | 100`, using the object's properties.
