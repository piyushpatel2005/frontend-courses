// TODO 1: Complete belowMinimum(record, minimum) to return the keys whose numeric values are strictly below the minimum, in entry order, without changing the record.
function belowMinimum(record, minimum) {
  return [];
}
// Supplied probe; leave this in place.
try {
  const r = { morning: 0, evening: 4, night: 1 };
  const before = JSON.stringify(r);
  console.log(
    "Below minimum: " +
      `${belowMinimum(r, 2).join(",")}|${belowMinimum({ a: 2, b: 1 }, 2).join(",")}|${belowMinimum({}, 2).length}|${JSON.stringify(r) === before}|${belowMinimum({ 10: 0, 2: 0, a: 0 }, 1).join(",")}`,
  );
} catch (error) {
  console.log("Below minimum: pending" + " - " + String(error));
}
