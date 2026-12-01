// TODO 1: Implement recursive power(base, exp) for nonnegative integer exponents: return 1 at exponent zero, otherwise multiply base by the result for exp - 1.
function power(base, exp) {
  return undefined;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      [
        power(2, 10),
        power(3, 3),
        power(5, 0),
        power(2, 1),
        power(-2, 3),
        power(0, 4),
        power(0, 0),
        power(0.5, 2),
      ].join(","),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
