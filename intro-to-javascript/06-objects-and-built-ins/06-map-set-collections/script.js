// TODO 1: Complete makeLookup(pairs) to return a new Map from the supplied entry pairs.
function makeLookup(pairs) {
  return null;
}
// Supplied probe; leave this in place.
try {
  const m = makeLookup([
    ["a", 2],
    ["a", 5],
    [7, 9],
    ["7", 11],
  ]);
  console.log(
    "Lookup: " +
      `${m instanceof Map}|${m.size}|${m.get("a")}|${m.get(7)}|${m.get("7")}|${makeLookup([]).size}`,
  );
} catch (error) {
  console.log("Lookup: pending" + " - " + String(error));
}
// TODO 2: Complete updateLookup(lookup, key, value) to store the value in the supplied Map and return that key's current value.
function updateLookup(lookup, key, value) {
  return null;
}
// Supplied probe; leave this in place.
try {
  const m = new Map([["a", 2]]);
  const first = updateLookup(m, "a", 0);
  const second = updateLookup(m, "b", 8);
  console.log(
    "Updated lookup: " +
      `${first}|${second}|${m.get("a")}|${m.get("b")}|${m.size}`,
  );
} catch (error) {
  console.log("Updated lookup: pending" + " - " + String(error));
}
