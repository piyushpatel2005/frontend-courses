test("Object methods and their receiver", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: [8,8,22,8]"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
