test("Look up values with Map: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|3|5|9|11|0"), true, "Check the supplied `CHECK 1` line.");
});

test("Look up values with Map: 2", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 2: 0|8|0|8|2"), true, "Check the supplied `CHECK 2` line.");
});
