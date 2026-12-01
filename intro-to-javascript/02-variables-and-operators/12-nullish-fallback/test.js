test("Step 1: replace a missing count", () => {
  assert.match(
    OUTPUT,
    /^missing: 10$/m,
    "Use the fallback for the supplied `undefined` count.",
  );
});
test("Step 2: preserve zero", () => {
  assert.match(
    OUTPUT,
    /^zero: 0$/m,
    "Keep the supplied zero; it is not `null` or `undefined`.",
  );
});
