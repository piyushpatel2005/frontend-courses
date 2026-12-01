function belowLimit(values, limit) {
  // TODO: Step 1: Return all values strictly below limit.
  return [];
}

// Supplied probes: leave these in place.
const values = [8, 3, 5, 1, 3];
const result = belowLimit(values, 5);
console.log(
  `Low: ${result.join(",")} | source: ${values.join(",")} | copy: ${result !== values}`,
);
result.pop();
console.log(`After edit: ${values.join(",")}`);
console.log(`Signed: ${belowLimit([0, -2, 4, -1], 0).join(",")}`);
console.log(`None: ${belowLimit([5, 9], 5).length}`);
const empty = [];
const emptyResult = belowLimit(empty, 5);
console.log(`Empty: ${emptyResult.length} | copy: ${emptyResult !== empty}`);
