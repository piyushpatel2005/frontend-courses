test("Step 1: recover only when parsing fails", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Parsing fallback: true|true|42|false|true|true|0",
    ),
    true,
    "Expected `Parsing fallback: true|true|42|false|true|true|0`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
