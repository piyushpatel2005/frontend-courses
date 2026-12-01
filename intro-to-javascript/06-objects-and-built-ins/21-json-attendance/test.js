test("Step 1: count visits without mutating input", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Topic counts: true|2|1|2|true|0|true"),
    true,
    "Expected `Topic counts: true|2|1|2|true|0|true`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
