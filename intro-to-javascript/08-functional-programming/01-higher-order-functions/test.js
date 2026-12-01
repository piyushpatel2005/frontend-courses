test("Wrap a callback in a new function: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: true"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
