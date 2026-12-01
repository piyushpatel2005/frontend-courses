test("Step 1: group the repeated charges", () => {
  assert.match(
    OUTPUT,
    /^total: 113$/m,
    "Multiply both per-night charges, then add the fee once.",
  );
});
