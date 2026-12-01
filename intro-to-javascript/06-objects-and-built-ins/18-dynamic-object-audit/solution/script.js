function readOwn(record, key) {
  return Object.hasOwn(record, key) ? record[key] : null;
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Own values: " +
      `${readOwn({ a: 0 }, "a")}|${readOwn({ a: false }, "a")}|empty:${readOwn({ a: "" }, "a")}|${readOwn({}, "a")}|${readOwn({}, "toString")}|${readOwn({ a: undefined }, "a")}`,
  );
} catch (error) {
  console.log("Own values: pending" + " - " + String(error));
}
