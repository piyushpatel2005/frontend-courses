function reverseCopy(values) {
  // TODO: Step 1: Return a reversed copy of the current order.
  return [];
}

// Supplied probes: leave these in place.
const numbers = [3, 12, 4, 2];
console.log(
  `Reversed: ${reverseCopy(numbers).join(",")} | Source: ${numbers.join(",")}`,
);
console.log(`Words: ${reverseCopy(["first", "last"]).join(",")}`);
console.log(`Single: ${reverseCopy([7]).join(",")}`);
console.log(`Empty: ${reverseCopy([]).length}`);
