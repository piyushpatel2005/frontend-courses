// TODO 1: Complete finiteOrNull(text) to convert with Number() and return the converted number when finite, otherwise null.
function finiteOrNull(text) {
  return undefined;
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
