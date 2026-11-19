function contactCity(record) {
  // TODO: Step 1: Safely read the city and supply a nullish fallback.
  return "";
}

// Supplied probes: leave these in place.
const record = { contact: { city: "Oslo" } };
console.log(`Present: ${contactCity(record)} | source: ${record.contact.city}`);
console.log(`Missing contact: ${contactCity({})}`);
console.log(`Null contact: ${contactCity({ contact: null })}`);
console.log(`Missing city: ${contactCity({ contact: {} })}`);
console.log(`Null city: ${contactCity({ contact: { city: null } })}`);
console.log(`Empty city: [${contactCity({ contact: { city: "" } })}]`);
