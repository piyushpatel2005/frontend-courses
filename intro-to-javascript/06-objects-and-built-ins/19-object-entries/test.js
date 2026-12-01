test("Step 1: filter keys in entry order", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Below minimum: morning,night|b|0|true|2,10,a",
    ),
    true,
    "Expected `Below minimum: morning,night|b|0|true|2,10,a`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
