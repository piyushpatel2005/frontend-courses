function power(base, exp) {
  if (exp === 0) return 1;
  return base * power(base, exp - 1);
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
