function readAvailability(slots, requested) {
  return Object.hasOwn(slots, requested) ? slots[requested] : null;
}
function lowShiftNames(slots, minimum) {
  return Object.entries(slots)
    .filter(([name, count]) => count < minimum)
    .map(([name]) => name);
}

// TODO 1: Complete auditShifts(slots, requested, minimum) to return { available, needsHelp } using the two supplied helpers, without modifying slots.
function auditShifts(slots, requested, minimum) {
  return null;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const s = {morning:0,evening:4,night:1}; const before = JSON.stringify(s); const a = auditShifts(s,"morning",2); const b = auditShifts(s,"missing",1); const c = auditShifts({},"toString",2); return `${a.available}|${a.needsHelp.join(",")}|${b.available}|${b.needsHelp.join(",")}|${c.available}|${c.needsHelp.length}|${JSON.stringify(s) === before}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}
