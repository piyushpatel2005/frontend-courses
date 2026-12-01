function filledCopy(values, value, start, end) {
  // TODO: Step 1: Return a filled copy without changing values.
  return [];
}

// Supplied probes: leave these in place.
const letters = ["A", "B", "C", "D", "E"];
const filled = filledCopy(letters, "X", 1, 4);
console.log(
  `Range: ${filled.join(",")} | source: ${letters.join(",")} | copy: ${filled !== letters}`,
);
filled.pop();
console.log(`After edit: ${letters.join(",")}`);
console.log(`Whole: ${filledCopy(["yes", "yes"], "no", 0, 2).join(",")}`);
console.log(`No range: ${filledCopy(["a", "b"], "x", 1, 1).join(",")}`);
const empty = [];
const emptyResult = filledCopy(empty, "x", 0, 0);
console.log(`Empty: ${emptyResult.length} | copy: ${emptyResult !== empty}`);
