// TODO 1: Complete isValidEmail(email) to return the result of testing the supplied basic pattern /^[^\s@]+@[^\s@]+\.[^\s@]+$/.
function isValidEmail(email) {
  return false;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      [
        "alice@example.test",
        "b@c.test",
        "no-at",
        "@domain.test",
        "a@b",
        "a b@c.test",
        "a@@b.test",
        "a@b.test\n",
        "alice@example.test",
      ]
        .map(isValidEmail)
        .join(","),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
