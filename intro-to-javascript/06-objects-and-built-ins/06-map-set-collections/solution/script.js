function makeLookup(pairs) {
  return new Map(pairs);
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const m = makeLookup([["a", 2], ["a", 5], [7, 9], ["7", 11]]); return `${m instanceof Map}|${m.size}|${m.get("a")}|${m.get(7)}|${m.get("7")}|${makeLookup([]).size}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}

function updateLookup(lookup, key, value) {
  lookup.set(key, value);
  return lookup.get(key);
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 2: " + ((() => { const m = new Map([["a", 2]]); const first = updateLookup(m, "a", 0); const second = updateLookup(m, "b", 8); return `${first}|${second}|${m.get("a")}|${m.get("b")}|${m.size}`; })()));
} catch (error) {
  console.log("CHECK 2: pending");
}
