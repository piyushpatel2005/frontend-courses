// TODO 1: Complete cleanName(name) to return the name without surrounding whitespace, preserving spaces between its words.
function cleanName(name) {
  return "";
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      JSON.stringify([
        cleanName("  Jo Lee  "),
        cleanName("\tAri\n"),
        cleanName(" \n\t "),
        cleanName("Nia"),
        cleanName("A  B"),
      ]),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
