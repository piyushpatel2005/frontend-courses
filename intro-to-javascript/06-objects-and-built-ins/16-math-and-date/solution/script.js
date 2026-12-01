function roundingChoices(value) {
  return [Math.ceil(value), Math.floor(value), Math.round(value)];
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
