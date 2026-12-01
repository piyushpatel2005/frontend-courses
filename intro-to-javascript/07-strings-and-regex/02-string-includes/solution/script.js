function containsText(text, search) {
  return text.includes(search);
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
