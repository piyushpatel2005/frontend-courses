function sortNumbers(numbers) {
  return numbers.slice().sort((a, b) => a - b);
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
