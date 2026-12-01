function distinctValues(values) {
  return new Set(values);
}
// Supplied probe; leave this in place.
try {
  const s = distinctValues(["a", "a", "A", 2, "2"]);
  console.log(
    "Distinct values: " +
      `${s instanceof Set}|${s.size}|${s.has("a")}|${s.has("A")}|${s.has(2)}|${s.has("2")}|${distinctValues([]).size}`,
  );
} catch (error) {
  console.log("Distinct values: pending" + " - " + String(error));
}
function addLabel(labels, label) {
  labels.add(label);
  return labels.size;
}
// Supplied probe; leave this in place.
try {
  const s = new Set(["a"]);
  console.log(
    "Added label: " + `${addLabel(s, "b")}|${addLabel(s, "b")}|${s.has("b")}`,
  );
} catch (error) {
  console.log("Added label: pending" + " - " + String(error));
}
