test("Round numbers with Math: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: 5,4,4|-4,-5,-4|3,2,3|-2,-3,-2|8,8,8"), true, "Check the supplied `CHECK 1` line.");
});
