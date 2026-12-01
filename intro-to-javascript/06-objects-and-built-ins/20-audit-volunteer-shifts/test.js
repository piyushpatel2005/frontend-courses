test("Step 1: combine the two object queries", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Shift report: 0|morning,night|null|morning|null|0|true",
    ),
    true,
    "Expected `Shift report: 0|morning,night|null|morning|null|0|true`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
