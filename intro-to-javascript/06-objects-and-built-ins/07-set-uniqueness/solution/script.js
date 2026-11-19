function distinctValues(values) {
  return new Set(values);
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const s = distinctValues(["a", "a", "A", 2, "2"]); return `${s instanceof Set}|${s.size}|${s.has("a")}|${s.has("A")}|${s.has(2)}|${s.has("2")}|${distinctValues([]).size}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}

function addLabel(labels, label) {
  labels.add(label);
  return labels.size;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 2: " + ((() => { const s = new Set(["a"]); return `${addLabel(s,"b")}|${addLabel(s,"b")}|${s.has("b")}`; })()));
} catch (error) {
  console.log("CHECK 2: pending");
}
