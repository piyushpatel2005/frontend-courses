// TODO 1: Complete containsText(text, search) to return whether text includes the exact substring search.
function containsText(text, search) {
  return false;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      [
        containsText("bookcase", "case"),
        containsText("Noon", "noon"),
        containsText("abc", ""),
        containsText("", ""),
        containsText("a", "abc"),
        containsText("abc", "z"),
      ].join(","),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
