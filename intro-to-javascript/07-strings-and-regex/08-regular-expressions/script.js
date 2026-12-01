// TODO 1: Complete isFiveDigits(text) to return whether the entire string contains exactly five digits from 0 through 9.
function isFiveDigits(text) {
  return false;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      ["12345", "00000", "1234", "123456", "a12345", "12345\n", "12 45", ""]
        .map(isFiveDigits)
        .join(","),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
