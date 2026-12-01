test("Step 1: return parsed values, not text", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Parsed values: true|0|2,3|42|false|true"),
    true,
    "Expected `Parsed values: true|0|2,3|42|false|true`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
