test("Transform records without mutation: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: true"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
