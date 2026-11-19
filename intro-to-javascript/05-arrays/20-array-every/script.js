function allPositive(values) {
  // TODO: Step 1: Return whether every value is above zero.
  return false;
}

// Supplied probes: leave these in place.
const values = [1, 2, 3];
console.log(`Positive: ${allPositive(values)} | source: ${values.join(",")}`);
console.log(`Zero: ${allPositive([1, 0, 3])}`);
console.log(`Negative: ${allPositive([-1, 2])}`);
console.log(`Single: ${allPositive([8])}`);
console.log(`Empty: ${allPositive([])}`);
