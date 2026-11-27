test("Copy JSON-safe nested data: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|true|2|3,4|true|0"), true, "Check the supplied `CHECK 1` line.");
});
