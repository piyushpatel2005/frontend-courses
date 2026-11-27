test("Serialize data as JSON: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: string|Sam|true|0,4|null|[]"), true, "Check the supplied `CHECK 1` line.");
});
