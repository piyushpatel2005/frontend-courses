test("Step 1: read the second entry", () => {
  assert.match(OUTPUT, /^second: 9$/m);
});
test("Step 2: read the length", () => {
  assert.match(OUTPUT, /^size: 3$/m);
});
