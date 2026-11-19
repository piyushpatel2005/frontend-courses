---
title: "Inherited Behavior"
slug: inherited-behavior
order: 5
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Call `super.describe()` inside the child method to get the parent description."
  - "Append `this.location` with a template literal."
summary: "A scheduled notice is a notice with one extra field. `extends Notice` links the child class to its parent. The child constructor calls `super(label)` to initialize the parent's part of the same object, then stores `hour`. Call `super` before using `this` in a derived constructor."
seo_title: "An inherited notice | Introduction to JavaScript"
seo_description: "A scheduled notice is a notice with one extra field. `extends Notice` links the child class to its parent. The child constructor calls `super(label)` to initialize the parent's part of the same object, then stores `hour`. Call `super` before using `this` in a derived constructor."
seo_keywords: javascript, inheritance, extends, super, override
---


A scheduled notice is a notice with one extra field. `extends Notice` links the child class to its parent. The child constructor calls `super(label)` to initialize the parent's part of the same object, then stores `hour`. Call `super` before using `this` in a derived constructor.

Both classes define `describe`, so a call on the child uses the child's version: this is overriding. Inside it, `super.describe()` runs the parent method with the same instance as `this`. It returns the common label; the child adds the time. `instanceof Notice` checks whether `Notice.prototype` appears in the instance's prototype chain.

```javascript run
class Notice {
  constructor(label) { this.label = label; }
  describe() { return `Notice: ${this.label}`; }
}
class ScheduleNotice extends Notice {
  constructor(label, hour) {
    super(label);
    this.hour = hour;
  }
  describe() { return `${super.describe()} at ${this.hour}`; }
}
const notice = new ScheduleNotice("Garden club", "10:00");
console.log(notice instanceof Notice);
console.log(notice.describe());
```

## Your Tasks

The starter supplies the parent class and both constructors. Edit the one TODO in `script.js`, Run to inspect the two notices, then Submit. These output checks cannot distinguish a `super` call from manually repeating the parent's text; use `super.describe()` to practice extending inherited behavior.

1. Complete `LocatedNotice.describe()` so it returns the parent description followed by ` in ` and the instance's `location`. The supplied calls should produce `Notice: Repairs in Room 2` and `Notice: Collection in Hall`.

Next, use inheritance for shapes that calculate their areas.
