function finiteOrNull(text) {
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Conversions: " +
      [
        finiteOrNull("12.5"),
        finiteOrNull("-3"),
        finiteOrNull("0"),
        finiteOrNull(""),
        finiteOrNull("   "),
        finiteOrNull("north"),
        finiteOrNull("Infinity"),
        finiteOrNull("-Infinity"),
      ]
        .map((value) => String(value))
        .join("|"),
  );
} catch (error) {
  console.log("Conversions: pending" + " - " + String(error));
}
