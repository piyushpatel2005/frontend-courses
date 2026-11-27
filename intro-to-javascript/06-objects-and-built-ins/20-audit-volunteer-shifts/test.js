test("Assemble a shift availability report: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 0|morning,night|null|morning|null|0|true"), true, "Check the supplied `CHECK 1` line.");
});
