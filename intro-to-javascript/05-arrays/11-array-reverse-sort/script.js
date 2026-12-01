function sortNumbers(numbers) {
  // TODO: Step 1: Return a numerically sorted copy.
  return [];
}

// Supplied probes: leave these in place.
const numbers = [3, 12, 4, 2];
console.log(
  `Sorted: ${sortNumbers(numbers).join(",")} | Source: ${numbers.join(",")}`,
);
const signed = [0, -2, 10, -2];
console.log(
  `Signed: ${sortNumbers(signed).join(",")} | Source: ${signed.join(",")}`,
);
console.log(`Empty: ${sortNumbers([]).length}`);
