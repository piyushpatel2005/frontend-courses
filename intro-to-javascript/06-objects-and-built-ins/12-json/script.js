// TODO 1: Complete serialize(value) to return JSON text for the supplied JSON-safe value.
function serialize(value) {
  return "";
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
