function parseValue(text) {
  return JSON.parse(text);
}
// Supplied probe; leave this in place.
try {
  const record = parseValue('{"ready":true,"count":0}');
  console.log(
    "Parsed values: " +
      `${record.ready}|${record.count}|${parseValue("[2,3]").join(",")}|${parseValue("42")}|${parseValue("false")}|${parseValue("null") === null}`,
  );
} catch (error) {
  console.log("Parsed values: pending" + " - " + String(error));
}
