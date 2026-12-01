class Shape {
  // TODO 1: Store color on this instance.
  constructor(color = "black") {}
}
class Circle extends Shape {
  // TODO 2: Initialize the parent color, then store radius.
  constructor(radius, color) {}
  // TODO 3: Return the rounded circle area.
  area() {}
  // TODO 4: Return the circle description.
  toString() {}
}
class Rectangle extends Shape {
  // TODO 5: Initialize the parent color, then store width and height.
  constructor(width, height, color) {}
  // TODO 6: Return the rectangle area.
  area() {}
  // TODO 7: Return the rectangle description.
  toString() {}
}
// Supplied guard: unfinished derived constructors must not stop earlier checks.
function tryCreate(make) {
  try {
    return make();
  } catch {
    return null;
  }
}
const circle = tryCreate(() => new Circle(5, "red"));
const rect = tryCreate(() => new Rectangle(4, 6, "blue"));
// TODO 8: Log both descriptions with the prefix "shape result: ". Use ?. for unfinished constructors.

// Supplied checkpoints. Do not replace them with fixed answers.
console.log(`CHECK color: ${new Shape().color}`);
console.log(
  `CHECK circle: ${circle?.radius},${circle?.color},${circle instanceof Shape}`,
);
console.log(
  `CHECK circle area: ${circle?.area()} | ${tryCreate(() => new Circle(2, "teal"))?.area()}`,
);
console.log(`CHECK circle description: ${circle?.toString()}`);
console.log(
  `CHECK rectangle: ${rect?.width},${rect?.height},${rect?.color},${rect instanceof Shape}`,
);
console.log(
  `CHECK rectangle area: ${rect?.area()} | ${tryCreate(() => new Rectangle(2, 3, "teal"))?.area()}`,
);
console.log(`CHECK rectangle description: ${rect?.toString()}`);
