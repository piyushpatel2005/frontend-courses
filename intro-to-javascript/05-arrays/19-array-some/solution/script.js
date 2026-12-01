function hasAdult(ages) {
  return ages.some((age) => age >= 18);
}

// Supplied probes: leave these in place.
const ages = [12, 17, 21];
console.log(`Mixed: ${hasAdult(ages)} | source: ${ages.join(",")}`);
console.log(`Boundary: ${hasAdult([18])}`);
console.log(`Younger: ${hasAdult([0, 12, 17])}`);
console.log(`All: ${hasAdult([20, 35])}`);
console.log(`Empty: ${hasAdult([])}`);
