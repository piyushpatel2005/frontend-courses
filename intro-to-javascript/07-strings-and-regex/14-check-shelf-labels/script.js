// TODO 1: Complete normalizeShelfLabel(input) to trim the edges and uppercase the input string.
function normalizeShelfLabel(input) {
  return "";
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      JSON.stringify([
        normalizeShelfLabel(" b-07 "),
        normalizeShelfLabel("\tc-12\n"),
        normalizeShelfLabel(" b -07 "),
        normalizeShelfLabel(""),
      ]),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}

// TODO 2: Complete isValidShelfLabel(input) to test the normalized whole string for rows A–C and bays 01–12. This depends on task 1.
function isValidShelfLabel(input) {
  return false;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 2: " +
      [
        "A-01",
        " b-07 ",
        "C-12",
        "A-01",
        "D-07",
        "A-00",
        "C-13",
        "A-1",
        "A-01extra",
        "xB-07",
        "B -07",
        "",
        "A-01\n",
      ]
        .map(isValidShelfLabel)
        .join(","),
  );
} catch (error) {
  console.log("CHECK 2: pending - " + String(error));
}
