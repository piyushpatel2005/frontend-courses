function isList(value) {
  return Array.isArray(value);
}

// Supplied probes: leave these calls in place.
console.log(`Populated: ${isList([4, 8])}`);
console.log(`Empty: ${isList([])}`);
console.log(`Text: ${isList("4,8")}`);
console.log(`Number: ${isList(4)}`);
console.log(`Null: ${isList(null)}`);
console.log(`Undefined: ${isList(undefined)}`);

function lastValue(values) {
  return values[values.length - 1];
}
console.log(`Last: ${lastValue([4, 8])},${lastValue([0])},${lastValue([])}`);

function replaceFirst(values, replacement) {
  values[0] = replacement;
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
