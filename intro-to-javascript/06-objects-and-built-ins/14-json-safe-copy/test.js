test("Step 1: separate nested JSON-safe data", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Nested copy: true|true|2|3,4|true|0"),
    true,
    "Expected `Nested copy: true|true|2|3,4|true|0`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
