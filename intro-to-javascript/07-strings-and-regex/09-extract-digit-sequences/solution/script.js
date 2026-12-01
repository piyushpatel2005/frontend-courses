function extractNumbers(text) {
  return text.match(/\d+/g) ?? [];
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      JSON.stringify([
        extractNumbers("3 cats and 12 dogs"),
        extractNumbers("A007 B42"),
        extractNumbers("-2.5"),
        extractNumbers("none"),
        extractNumbers(""),
      ]),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
