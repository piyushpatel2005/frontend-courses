// TODO 1: Complete extractNumbers(text) to return all digit-sequence strings using /\d+/g, or an empty array when none occur.
function extractNumbers(text) {
  return [];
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
