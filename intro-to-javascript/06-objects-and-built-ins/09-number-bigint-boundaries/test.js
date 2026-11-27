test("Validate converted numbers: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 12.5|-3|0|0|0|null|null|null"), true, "Check the supplied `CHECK 1` line.");
});
