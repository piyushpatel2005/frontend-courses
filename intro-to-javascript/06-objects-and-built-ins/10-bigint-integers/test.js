test("Keep large integers exact: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: bigint|9007199254740994|9007199254740995|1|-1"), true, "Check the supplied `CHECK 1` line.");
});
