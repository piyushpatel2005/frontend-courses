// TODO 1: Complete utcParts(timestamp) to return [year, month, day] using UTC getters, with a one-based calendar month.
function utcParts(timestamp) {
  return [];
}
// Supplied probe; leave this in place.
try {
  console.log(
    "UTC parts: " +
      [
        utcParts("2024-05-06T00:00:00Z"),
        utcParts("2025-01-01T00:15:00Z"),
        utcParts("2024-12-31T23:45:00Z"),
        utcParts("2024-02-29T12:00:00Z"),
      ]
        .map((parts) => parts.join(","))
        .join("|"),
  );
} catch (error) {
  console.log("UTC parts: pending" + " - " + String(error));
}
