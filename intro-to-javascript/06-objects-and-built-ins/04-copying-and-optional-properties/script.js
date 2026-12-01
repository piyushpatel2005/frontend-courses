function withLabel(source, label) {
  // TODO: Step 1: Copy source and override label in the new object.
  return {};
}

// Supplied probes: leave these in place.
const source = { label: "Morning", remaining: 0, contact: { city: "Oslo" } };
const revised = withLabel(source, "Evening");
console.log(
  `Copy: ${revised.label} | ${revised.remaining} | ${source.label} | ${revised !== source}`,
);
console.log(`Nested shared: ${revised.contact === source.contact}`);
revised.label = "Changed";
console.log(`After edit: ${source.label}`);
const other = withLabel({ label: "Old", count: 7 }, "New");
console.log(`Other: ${other.label} | ${other.count}`);
console.log(`Empty: ${withLabel({}, "First").label}`);
