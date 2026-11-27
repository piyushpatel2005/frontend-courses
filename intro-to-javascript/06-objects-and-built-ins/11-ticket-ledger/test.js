test("Calculate totals from small BigInt counts: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 58.5|15|0|0|number"), true, "Check the supplied `CHECK 1` line.");
});
