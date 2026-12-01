---
title: "Initialize subclasses and override calculations"
slug: inheritance
order: 6
language: javascript
runtime: pyodide
lesson_type: coding
validationRules: []
hints:
  - "Use `extends` to inherit: `class Child extends Parent {}`"
  - "Call `super(args)` inside the child constructor before using `this`."
  - "Override a parent method by defining it again in the child class."
summary: "Give circles and rectangles a shared color property while letting each calculate its own area. The notice demo showed how a child constructor initializes the inherited part with `super`."
seo_title: "Initialize subclasses and override calculations | Introduction to JavaScript"
seo_description: "Give circles and rectangles a shared color property while letting each calculate its own area. The notice demo showed how a child constructor initializes the inherited part with `super`."
seo_keywords: javascript, inheritance, beginner javascript, programming practice
---


Give circles and rectangles a shared color property while letting each calculate its own area. The notice demo showed how a child constructor initializes the inherited part with `super`.

Store dimensions on each instance, not in fixed output strings. Circle area is `Math.PI * radius ** 2`. `Math.PI` supplies π, and `radius ** 2` means `radius * radius`. To return a number rounded to two decimal places, multiply by 100, round with `Math.round`, then divide by 100. Rectangle area is width times height.

The `Dog` example below has no constructor of its own; JavaScript supplies a derived constructor that forwards arguments to the parent. If you write your own derived constructor, as the exercise does, you must call `super` yourself before accessing `this`. The supplied `tryCreate` helper catches errors from unfinished constructors so the Shape task can be checked first. Its `?.` probes display missing values rather than stopping the script.

## Basic inheritance

```javascript run
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound.`;
  }

  toString() {
    return `Animal(${this.name})`;
  }
}

class Dog extends Animal {
  speak() {
    return `${this.name} barks.`;
  }
}

class Cat extends Animal {
  speak() {
    return `${this.name} meows.`;
  }
}

const dog = new Dog("Rex");
console.log(dog.speak());
console.log(dog.toString());
```

## Calling the parent with `super`

This snippet continues with the `Animal` class above.

```javascript
class TaggedAnimal extends Animal {
  constructor(name, tag) {
    super(name); // initialize the Animal before using this
    this.tag = tag;
  }
  toString() {
    return `${super.toString()} #${this.tag}`;
  }
}
console.log(new TaggedAnimal("Rex", 5).toString()); // Animal(Rex) #5
```

## `instanceof` check

These expressions use the same `dog`, `Dog`, `Animal`, and `Cat` from the first example. The comments show returned values; an expression alone does not print a Console line.

```javascript
dog instanceof Dog; // true
dog instanceof Animal; // true — Dog IS an Animal
dog instanceof Cat; // false
```

Edit the numbered TODOs in `script.js`, then Run and Submit. Keep the supplied probes. Each area needs its dimensions from the corresponding constructor; each description also needs its inherited color and area method. The final log combines both completed descriptions. Use `circle?.toString()` and `rect?.toString()` there so an unfinished constructor does not stop other checks. Output checks cannot establish that you used inheritance rather than reproducing the same text.

Keep construction, calculation and description separate. An area method should return a number; the description method decides how to place that number in text.

The first complete Animal/Dog example prints:

```text
Rex barks.
Animal(Rex)
```

The first line uses the override; the second uses an inherited method. The later TaggedAnimal and `instanceof` fragments depend on that first example and are not independent programs.

The second circle and rectangle in the probes have different dimensions. Their areas should be `12.57` and `6`, so returning only the first instances' areas cannot satisfy the calculation checks.

## Your Tasks

1. Store the supplied `color` in `Shape`; the default is `"black"`.
2. Initialize `Circle` by calling `super(color)` before storing `radius`.
3. Return the circle area rounded to two decimal places from `area()`.
4. Return `Circle(radius: R, color: C, area: A)` from `toString()` using the instance values and its area method.
5. Initialize `Rectangle` by calling `super(color)` before storing `width` and `height`.
6. Return width times height from `Rectangle.area()`.
7. Return `Rectangle(W×H, color: C, area: A)` from its `toString()` using instance values.
8. Log the two descriptions, joined by ` | ` and prefixed with `shape result: `.
