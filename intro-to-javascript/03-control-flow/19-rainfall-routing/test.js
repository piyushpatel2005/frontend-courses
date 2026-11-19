test("Step 1: count qualifying readings", () => {
  assert.match(OUTPUT, /^alerts: 2,1,0$/m);
});
