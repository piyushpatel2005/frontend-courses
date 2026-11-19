test("Step 1: convert admission", () => {
  assert.match(OUTPUT, /^admission: 18 number$/m);
});
test("Step 2: convert refreshments", () => {
  assert.match(OUTPUT, /^refreshment: 4 number$/m);
});
test("Step 3: convert the fee", () => {
  assert.match(OUTPUT, /^fee: 6 number$/m);
});
test("Step 4: inspect the per-guest sum", () => {
  assert.match(OUTPUT, /^per guest: 22$/m);
});
test("Step 5: calculate the complete expense", () => {
  assert.match(OUTPUT, /^expense total: 72$/m);
});
