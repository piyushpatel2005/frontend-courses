// TODO 1: Complete distinctValues(values) to return a new Set containing the supplied values.
function distinctValues(values) {
  return null;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const s = distinctValues(["a", "a", "A", 2, "2"]); return `${s instanceof Set}|${s.size}|${s.has("a")}|${s.has("A")}|${s.has(2)}|${s.has("2")}|${distinctValues([]).size}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}

// TODO 2: Complete addLabel(labels, label) to add the label to the supplied Set and return its size.
function addLabel(labels, label) {
  return null;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 2: " + ((() => { const s = new Set(["a"]); return `${addLabel(s,"b")}|${addLabel(s,"b")}|${s.has("b")}`; })()));
} catch (error) {
  console.log("CHECK 2: pending");
}
