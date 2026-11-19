test("Step 1: replace a missing count", () => {
  assert.match(OUTPUT, /^missing: 10$/m);
});
test("Step 2: preserve zero", () => {
  assert.match(OUTPUT, /^zero: 0$/m);
});
