function combineLists(first, second) {
  // TODO: Step 1: Combine both lists into a new array.
  return [];
}

// Supplied probes: leave these in place.
const first = [2, 4];
const second = [6];
const combined = combineLists(first, second);
console.log(`Combined: ${combined.join(",")}`);
console.log(`Sources before pop: ${first.join(",")} | ${second.join(",")}`);
combined.pop();
console.log(`Sources: ${first.join(",")} | ${second.join(",")}`);
console.log(`Empty first: ${combineLists([], [9]).join(",")}`);
console.log(`Empty second: ${combineLists([7], []).join(",")}`);
console.log(`Both empty: ${combineLists([], []).length}`);
