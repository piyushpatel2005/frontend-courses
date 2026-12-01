function isList(value) {
  // TODO 1: Return whether value is an array.
  return undefined;
}

// Supplied probes: leave these calls in place.
console.log(`Populated: ${isList([4, 8])}`);
console.log(`Empty: ${isList([])}`);
console.log(`Text: ${isList("4,8")}`);
console.log(`Number: ${isList(4)}`);
console.log(`Null: ${isList(null)}`);
console.log(`Undefined: ${isList(undefined)}`);

function lastValue(values) {
  // TODO 2: Read the last item, using the array's length.
  return undefined;
}
console.log(`Last: ${lastValue([4, 8])},${lastValue([0])},${lastValue([])}`);

function replaceFirst(values, replacement) {
  // TODO 3: Update the first item and return the same array.
  return values;
}
const colors = ["red", "amber"];
const sameColors = colors;
const updated = replaceFirst(colors, "blue");
console.log(
  `Updated: ${colors.join(",")} | Alias: ${sameColors.join(",")} | Same: ${updated === colors}`,
);
const counts = [2, 4];
const changed = replaceFirst(counts, 0);
console.log(
  `Zero replacement: ${counts.join(",")} | Same: ${changed === counts}`,
);
