function textRange(text, start, end) {
  return text.slice(start, end);
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      JSON.stringify([
        textRange("abcdef", 1, 4),
        textRange("abcdef", 0, 2),
        textRange("abc", 2, 20),
        textRange("abc", 2, 2),
        textRange("", 0, 4),
      ]),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
