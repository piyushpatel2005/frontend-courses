function maskEmail(email) {
  const [local, domain] = email.split("@");
  return `${local[0]}${"*".repeat(local.length - 1)}@${domain}`;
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
