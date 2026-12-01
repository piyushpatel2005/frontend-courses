test("Step 1: sum the values", () => {
  assert.match(
    OUTPUT,
    /^sums: 2,15,10,0$/m,
    "Accumulate every value and return zero for the empty list.",
  );
});
