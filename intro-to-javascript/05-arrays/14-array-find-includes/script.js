function firstAbove(values, limit) {
  // TODO: Step 1: Return the first value strictly above limit.
  return undefined;
}

// Supplied probes: leave these in place.
const prices = [15, 75, 60, 20];
console.log(`First: ${firstAbove(prices, 50)} | source: ${prices.join(",")}`);
console.log(`Boundary: ${firstAbove([50, 51, 90], 50)}`);
console.log(`Missing: ${firstAbove([4, 8], 8)}`);
console.log(`Zero: ${firstAbove([-2, 0, 3], -1)}`);
console.log(`Empty: ${firstAbove([], 10)}`);
