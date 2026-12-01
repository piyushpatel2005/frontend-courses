// TODO 1: Complete roundingChoices(value) to return an array containing its ceiling, floor and nearest integer, in that order.
function roundingChoices(value) {
  return [];
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Rounding: " +
      [
        roundingChoices(4.2),
        roundingChoices(-4.2),
        roundingChoices(2.5),
        roundingChoices(-2.5),
        roundingChoices(8),
      ]
        .map((parts) => parts.join(","))
        .join("|"),
  );
} catch (error) {
  console.log("Rounding: pending" + " - " + String(error));
}
