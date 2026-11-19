function withDoubles(values) {
  // TODO: Step 1: Collect each value followed by its double.
  return [];
}

// Supplied probes: leave these in place.
const values = [2, 6, 1];
const result = withDoubles(values);
console.log(`Pairs: ${JSON.stringify(result)} | source: ${values.join(",")}`);
result.pop();
console.log(`After edit: ${values.join(",")}`);
console.log(`Signed: ${JSON.stringify(withDoubles([-3, 0, 4]))}`);
console.log(`Single: ${JSON.stringify(withDoubles([8]))}`);
console.log(`Empty: ${JSON.stringify(withDoubles([]))}`);
