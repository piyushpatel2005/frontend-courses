function add(a, b) {
  return a + b;
}
console.log(`Add: ${add(3, 4)},${add(-2, 2)},${add(0, 5)}`);
function subtract(a, b) {
  return a - b;
}
console.log(`Subtract: ${subtract(10, 4)},${subtract(2, 5)}`);
function multiply(a, b) {
  return a * b;
}
console.log(`Multiply: ${multiply(3, 5)},${multiply(0, 8)},${multiply(-2, 3)}`);
function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}
console.log(
  `Divide: ${divide(10, 2)},${divide(8, 0)},${divide(0, 2)},${divide(3, 2)}`,
);
function calculate(a, op, b) {
  if (op === "+") return add(a, b);
  if (op === "-") return subtract(a, b);
  if (op === "*") return multiply(a, b);
  if (op === "/") return divide(a, b);
  return null;
}
console.log(
  `Calculate: ${calculate(10, "+", 5)},${calculate(10, "-", 3)},${calculate(6, "*", 7)},${calculate(9, "/", 3)},${calculate(8, "/", 0)},${calculate(1, "%", 1)}`,
);
console.log(`10 + 5 = ${calculate(10, "+", 5)}`);
const result = calculate(8, "/", 0);
if (result === null) console.log("8 / 0 = Error: Division by zero");
else console.log(`8 / 0 = ${result}`);
