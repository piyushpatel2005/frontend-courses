test("Step 1: convert only the small count", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Totals: 58.5|15|0|0|number"),
    true,
    "Expected `Totals: 58.5|15|0|0|number`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
