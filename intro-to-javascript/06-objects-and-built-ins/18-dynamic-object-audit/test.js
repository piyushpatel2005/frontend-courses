test("Step 1: distinguish own values from missing keys", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Own values: 0|false|empty:|null|null|undefined",
    ),
    true,
    "Expected `Own values: 0|false|empty:|null|null|undefined`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
