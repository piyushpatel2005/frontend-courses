test("Step 1: return finite converted values", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Conversions: 12.5|-3|0|0|0|null|null|null"),
    true,
    "Expected `Conversions: 12.5|-3|0|0|0|null|null|null`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
