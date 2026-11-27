test("Read UTC date parts: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 2024,5,6|2025,1,1|2024,12,31|2024,2,29"), true, "Check the supplied `CHECK 1` line.");
});
