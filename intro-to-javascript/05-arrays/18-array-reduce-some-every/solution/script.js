function totalFrom(values, initial) {
  return values.reduce((sum, value) => sum + value, initial);
}

// Supplied probes: leave these in place.
const values = [5, 10, 15];
console.log(`Total: ${totalFrom(values, 0)} | source: ${values.join(",")}`);
console.log(`Initial: ${totalFrom([2, 3], 10)}`);
console.log(`Signed: ${totalFrom([-5, 2, 0], 8)}`);
console.log(`Single: ${totalFrom([7], 4)}`);
console.log(`Empty: ${totalFrom([], 9)}`);
