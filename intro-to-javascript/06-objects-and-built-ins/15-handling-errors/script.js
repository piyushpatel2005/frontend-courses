// TODO 1: Complete parseOrNull(text) with try/catch: return parsed JSON on success and null only when parsing throws.
function parseOrNull(text) {
  return undefined;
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
