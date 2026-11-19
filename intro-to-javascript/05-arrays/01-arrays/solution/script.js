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
