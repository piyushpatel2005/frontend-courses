function doubleNumbers(numbers) {
  return numbers.map((number) => number * 2);
}

// Supplied probes: leave these in place.
const numbers = [1, 2, 3];
console.log(`Doubled: ${doubleNumbers(numbers).join(",")}`);
console.log(`Source: ${numbers.join(",")}`);
console.log(`Other: ${doubleNumbers([0, -4, 5]).join(",")}`);
console.log(`Empty: ${doubleNumbers([]).length}`);
