// TODO 1: Complete maskEmail(email) to keep the first local-part character, replace its remaining characters with *, and preserve @ plus the domain.
function maskEmail(email) {
  return "";
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      ["alice@example.test", "bob@domain.test", "a@b.test", "ab@c.test"]
        .map(maskEmail)
        .join("|"),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
