function removeLast(values) {
  // TODO: Step 1: Remove and return the last array item.
  return undefined;
}

// Supplied probes: leave these in place.
const queue = ["first", "second", "third"];
console.log(`Removed: ${removeLast(queue)} | Left: ${queue.join(",")}`);
const single = [7];
console.log(`Single: ${removeLast(single)} | Length: ${single.length}`);
const empty = [];
console.log(`Empty: ${removeLast(empty)} | Length: ${empty.length}`);
