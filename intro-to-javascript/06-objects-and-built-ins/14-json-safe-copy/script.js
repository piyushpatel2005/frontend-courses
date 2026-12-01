// TODO 1: Complete copyData(value) to return a separate nested copy of JSON-safe data using a JSON round trip.
function copyData(value) {
  return null;
}
// Supplied probe; leave this in place.
try {
  const src = { nested: { count: 2 }, items: [3, 4] };
  const c = copyData(src);
  const separate =
    c !== src && c.nested !== src.nested && c.items !== src.items;
  const equal = c.nested.count === 2 && c.items.join(",") === "3,4";
  c.nested.count = 9;
  c.items.push(5);
  console.log(
    "Nested copy: " +
      `${separate}|${equal}|${src.nested.count}|${src.items.join(",")}|${copyData(null) === null}|${copyData([]).length}`,
  );
} catch (error) {
  console.log("Nested copy: pending" + " - " + String(error));
}
