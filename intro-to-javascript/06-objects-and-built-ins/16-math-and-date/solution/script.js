function roundingChoices(value) {
  return [Math.ceil(value), Math.floor(value), Math.round(value)];
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ([roundingChoices(4.2),roundingChoices(-4.2),roundingChoices(2.5),roundingChoices(-2.5),roundingChoices(8)].map(parts => parts.join(",")).join("|")));
} catch (error) {
  console.log("CHECK 1: pending");
}
