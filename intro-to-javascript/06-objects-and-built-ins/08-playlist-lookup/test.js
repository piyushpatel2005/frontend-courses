test("Summarize a playlist lookup: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 203 | 2 / 0 | 1 / unknown | 0"), true, "Check the supplied `CHECK 1` line.");
});
