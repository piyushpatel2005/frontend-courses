function belowMinimum(record, minimum) {
  return Object.entries(record)
    .filter(([key, value]) => value < minimum)
    .map(([key]) => key);
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const r = {morning:0,evening:4,night:1}; const before = JSON.stringify(r); return `${belowMinimum(r,2).join(",")}|${belowMinimum({a:2,b:1},2).join(",")}|${belowMinimum({},2).length}|${JSON.stringify(r) === before}|${belowMinimum({10:0,2:0,a:0},1).join(",")}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}
