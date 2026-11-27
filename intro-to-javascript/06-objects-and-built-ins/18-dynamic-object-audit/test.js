test("Read a computed object key: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 0|false|empty:|null|null|undefined"), true, "Check the supplied `CHECK 1` line.");
});
