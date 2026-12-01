test("Step 1: construct distinct values", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Distinct values: true|4|true|true|true|true|0",
    ),
    true,
    "Expected `Distinct values: true|4|true|true|true|true|0`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});

test("Step 2: add without counting a duplicate", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Added label: 2|2|true"),
    true,
    "Expected `Added label: 2|2|true`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
