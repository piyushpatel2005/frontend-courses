test("Keep distinct values with Set: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|4|true|true|true|true|0"), true, "Check the supplied `CHECK 1` line.");
});

test("Keep distinct values with Set: 2", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 2: 2|2|true"), true, "Check the supplied `CHECK 2` line.");
});
