// TODO 1: Complete parseValue(text) to return the value represented by the valid JSON text.
function parseValue(text) {
  return undefined;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const record = parseValue('{"ready":true,"count":0}'); return `${record.ready}|${record.count}|${parseValue("[2,3]").join(",")}|${parseValue("42")}|${parseValue("false")}|${parseValue("null") === null}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}
