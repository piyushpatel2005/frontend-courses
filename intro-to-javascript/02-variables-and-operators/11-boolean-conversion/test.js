test("Step 1: convert zero", () => {
  assert.match(OUTPUT, /^count flag: false boolean$/m);
});
test("Step 2: convert nonempty text", () => {
  assert.match(OUTPUT, /^text flag: true boolean$/m);
});
