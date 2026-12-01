function normalizeShelfLabel(input) {
  return input.trim().toUpperCase();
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

function isValidShelfLabel(input) {
  return /^[A-C]-(0[1-9]|1[0-2])$/.test(normalizeShelfLabel(input));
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
