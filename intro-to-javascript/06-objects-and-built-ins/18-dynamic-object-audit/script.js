// TODO 1: Complete readOwn(record, key) to return the own property value, or null when that own property is absent.
function readOwn(record, key) {
  return null;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + (`${readOwn({a:0},"a")}|${readOwn({a:false},"a")}|empty:${readOwn({a:""},"a")}|${readOwn({},"a")}|${readOwn({},"toString")}|${readOwn({a:undefined},"a")}`));
} catch (error) {
  console.log("CHECK 1: pending");
}
