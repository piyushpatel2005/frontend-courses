test("Scan an object with Object.entries: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: morning,night|b|0|true|2,10,a"), true, "Check the supplied `CHECK 1` line.");
});
