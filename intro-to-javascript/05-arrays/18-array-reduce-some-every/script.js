function totalFrom(values, initial) {
  // TODO: Step 1: Accumulate the values starting from initial.
  return 0;
}

// Supplied probes: leave these in place.
const values = [5, 10, 15];
console.log(`Total: ${totalFrom(values, 0)} | source: ${values.join(",")}`);
console.log(`Initial: ${totalFrom([2, 3], 10)}`);
console.log(`Signed: ${totalFrom([-5, 2, 0], 8)}`);
console.log(`Single: ${totalFrom([7], 4)}`);
console.log(`Empty: ${totalFrom([], 9)}`);
