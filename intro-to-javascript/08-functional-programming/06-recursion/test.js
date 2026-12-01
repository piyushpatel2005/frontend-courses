test("Trace recursive calls: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: 1024,27,1,2,-8,0,1,0.25"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
