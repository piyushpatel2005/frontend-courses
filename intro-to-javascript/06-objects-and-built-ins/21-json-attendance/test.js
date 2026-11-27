test("Count records by key: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|2|1|2|true|0|true"), true, "Check the supplied `CHECK 1` line.");
});
