function flattenGroups(groups) {
  // TODO: Step 1: Return groups flattened by one level.
  return [];
}

// Supplied probes: leave these in place.
const groups = [[1, 2], [], [3, 4]];
const result = flattenGroups(groups);
console.log(
  `Flat: ${JSON.stringify(result)} | source: ${JSON.stringify(groups)} | copy: ${result !== groups}`,
);
result.pop();
console.log(`After edit: ${JSON.stringify(groups)}`);
console.log(`One level: ${JSON.stringify(flattenGroups([[1, [2, 3]]]))}`);
console.log(`Mixed: ${JSON.stringify(flattenGroups([1, [2], 3]))}`);
const empty = [];
const emptyResult = flattenGroups(empty);
console.log(`Empty: ${emptyResult.length} | copy: ${emptyResult !== empty}`);
