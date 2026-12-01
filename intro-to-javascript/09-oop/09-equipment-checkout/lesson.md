---
title: "Count composed objects through public getters"
slug: equipment-checkout
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Filter `this.items` using each item's public `available` getter."
  - "Return the filtered array's `length`; the desk contains equipment but is not equipment itself."
summary: "Use composition to count independently loanable equipment through public availability getters."
seo_title: "Count composed objects through public getters | Introduction to JavaScript"
seo_description: "Count currently available objects in a composed equipment desk without accessing their private loan fields."
seo_keywords: javascript, oop project, inheritance, private state
---


An equipment desk loans camera kits. The base `Equipment` class owns private loan state and the methods that change it. `CameraKit` adds a lens and a more specific description.

The child cannot read `#onLoan` directly: that name belongs to its declaring class. It can call inherited public methods and read the public `available` getter. Calling `kit.checkout()` therefore runs parent-defined behavior on the camera kit's own state.

Inheritance fits this “a camera kit is equipment” relationship. Composition is different: an equipment desk could have an array of kits without extending `Equipment`. Use a property to hold the other objects when one object has or uses them, rather than treating it as their subtype.

```javascript run
class Equipment {
  #onLoan = false;
  constructor(label) {
    this.label = label;
  }
  checkout() {
    if (this.#onLoan) return false;
    this.#onLoan = true;
    return true;
  }
  returnItem() {
    if (!this.#onLoan) return false;
    this.#onLoan = false;
    return true;
  }
  get available() {
    return !this.#onLoan;
  }
  describe() {
    return `${this.label}: ${this.available ? "ready" : "on loan"}`;
  }
}
class CameraKit extends Equipment {
  constructor(label, lens) {
    super(label);
    this.lens = lens;
  }
  describe() {
    return `${super.describe()} (${this.lens} lens)`;
  }
}
const kit = new CameraKit("Travel camera", "wide");
console.log(kit.checkout());
console.log(kit.checkout());
console.log(kit.describe());
kit.returnItem();
console.log(kit.describe());
```


![Successful State Changes](equipment-loan-transitions.svg)

The arrows show successful calls on the same kit. A second checkout is refused and leaves it on loan.


## What to notice

Without the return call, the last description would still say `on loan`.

Count current availability each time the getter runs. Saving the initial count would miss later checkouts and returns on the contained equipment.

The camera example prints:

```text
true
false
Travel camera: on loan (wide lens)
Travel camera: ready (wide lens)
```

Its description changes after the return; the exercise desk will observe the same change through each item's public availability getter.

## Your Tasks

Practice the composition alternative in `script.js`. An `EquipmentDesk` holds an array of equipment objects in `this.items`; it does not extend `Equipment`. Its getter can inspect each object's public `available` property without accessing private fields. Reuse the array filtering you learned earlier to select available items and count them.

1. Complete `EquipmentDesk.availableCount` so it returns the number of currently available items, including zero for an empty desk.

Run to observe checkout and return changing the count, then Submit. Keep the supplied probes. Output checks verify counts but cannot enforce composition or privacy. Next, build a library book checkout model.
