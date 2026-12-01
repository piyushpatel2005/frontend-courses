test("Split text into parts: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: alice|example.test|a|b.test"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
