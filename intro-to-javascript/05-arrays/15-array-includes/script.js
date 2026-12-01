function containsValue(values, value) {
  // TODO: Step 1: Return whether values contains value.
  return false;
}

// Supplied probes: leave these in place.
const prices = [15, 40, 75];
console.log(
  `Present: ${containsValue(prices, 40)} | source: ${prices.join(",")}`,
);
console.log(`Absent: ${containsValue(prices, 20)}`);
console.log(`Type: ${containsValue(prices, "40")}`);
console.log(`Text: ${containsValue(["Tea", "Rice"], "Tea")}`);
console.log(`Case: ${containsValue(["Tea"], "tea")}`);
console.log(`Zero: ${containsValue([0], 0)}`);
console.log(`Empty: ${containsValue([], 0)}`);
