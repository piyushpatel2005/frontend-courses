function parseOrNull(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Parsing fallback: " +
      `${parseOrNull("{bad}") === null}|${parseOrNull("") === null}|${parseOrNull("42")}|${parseOrNull("false")}|${parseOrNull('{"ready":true}').ready}|${parseOrNull("null") === null}|${parseOrNull("[]").length}`,
  );
} catch (error) {
  console.log("Parsing fallback: pending" + " - " + String(error));
}
