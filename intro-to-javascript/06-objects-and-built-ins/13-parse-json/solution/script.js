function parseValue(text) {
  return JSON.parse(text);
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const record = parseValue('{"ready":true,"count":0}'); return `${record.ready}|${record.count}|${parseValue("[2,3]").join(",")}|${parseValue("42")}|${parseValue("false")}|${parseValue("null") === null}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}
