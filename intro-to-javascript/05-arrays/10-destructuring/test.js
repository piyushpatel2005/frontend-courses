test("Step 1: Name coordinates by position", () => {
  assert.match(OUTPUT, /^Coordinates: 40\.7128 \| -74\.006$/m);
});
test("Step 2: Skip the middle stop", () => {
  assert.match(OUTPUT, /^Stops: Harbor \| Library$/m);
});
test("Step 3: Reverse a pair without changing its source", () => {
  assert.match(OUTPUT, /^Swaps: 2,1 \| b,a$/m);
  assert.match(OUTPUT, /^Source: 1,2$/m);
});
