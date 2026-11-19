function hasAdult(ages) {
  // TODO: Step 1: Return whether any age is at least 18.
  return false;
}

// Supplied probes: leave these in place.
const ages = [12, 17, 21];
console.log(`Mixed: ${hasAdult(ages)} | source: ${ages.join(",")}`);
console.log(`Boundary: ${hasAdult([18])}`);
console.log(`Younger: ${hasAdult([0, 12, 17])}`);
console.log(`All: ${hasAdult([20, 35])}`);
console.log(`Empty: ${hasAdult([])}`);
