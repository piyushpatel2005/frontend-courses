// TODO 1: Complete countTopics(visits) to return a new Map of topic counts, including an empty Map for an empty array.
function countTopics(visits) {
  return null;
}
// Supplied probe; leave this in place.
try {
  const input = [{ topic: "A" }, { topic: "B" }, { topic: "A" }];
  const before = JSON.stringify(input);
  const m = countTopics(input);
  const empty = countTopics([]);
  console.log(
    "Topic counts: " +
      `${m instanceof Map}|${m.get("A")}|${m.get("B")}|${m.size}|${empty instanceof Map}|${empty.size}|${JSON.stringify(input) === before}`,
  );
} catch (error) {
  console.log("Topic counts: pending" + " - " + String(error));
}
