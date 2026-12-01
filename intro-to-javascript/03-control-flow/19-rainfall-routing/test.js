test("Step 1: count qualifying readings", () => {
  assert.match(
    OUTPUT,
    /^alerts: 2,1,0$/m,
    "Count each qualifying reading once, including the threshold and an empty list.",
  );
});
