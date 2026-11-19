function countTopics(visits) {
  const counts = new Map();
  for (const visit of visits) {
    counts.set(visit.topic, (counts.get(visit.topic) ?? 0) + 1);
  }
  return counts;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const input = [{topic:"A"},{topic:"B"},{topic:"A"}]; const before = JSON.stringify(input); const m = countTopics(input); const empty = countTopics([]); return `${m instanceof Map}|${m.get("A")}|${m.get("B")}|${m.size}|${empty instanceof Map}|${empty.size}|${JSON.stringify(input) === before}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}
