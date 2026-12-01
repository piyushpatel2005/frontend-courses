function serialize(value) {
  return JSON.stringify(value);
}
// Supplied probe; leave this in place.
try {
  const text = serialize({ name: "Sam", active: true, scores: [0, 4] });
  const v = JSON.parse(text);
  console.log(
    "Serialized values: " +
      `${typeof text}|${v.name}|${v.active}|${v.scores.join(",")}|${serialize(null)}|${serialize([])}`,
  );
} catch (error) {
  console.log("Serialized values: pending" + " - " + String(error));
}
