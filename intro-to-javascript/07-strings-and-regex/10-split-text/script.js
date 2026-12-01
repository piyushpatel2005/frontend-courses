// TODO 1: Complete addressParts(email) to split at "@" and return { local, domain } with the two parts.
function addressParts(email) {
  return null;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const a = addressParts("alice@example.test");
        const b = addressParts("a@b.test");
        return `${a.local}|${a.domain}|${b.local}|${b.domain}`;
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
