// TODO 1: Complete caseVersions(text) to return [uppercaseText, lowercaseText] using the two case-conversion methods.
function caseVersions(text) {
  return [];
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      [caseVersions("Hello World"), caseVersions(" Room 7 "), caseVersions("")]
        .map((pair) => JSON.stringify(pair))
        .join("|"),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
