test("Step 1: return JSON text that preserves data", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Serialized values: string|Sam|true|0,4|null|[]",
    ),
    true,
    "Expected `Serialized values: string|Sam|true|0,4|null|[]`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
