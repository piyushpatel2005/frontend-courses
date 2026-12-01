test("Find a substring: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: true,false,true,true,false,false"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
