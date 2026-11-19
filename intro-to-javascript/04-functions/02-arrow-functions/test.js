test("Step 1: squares", () => {
  assert.match(OUTPUT, /^Squares: 25,9,0$/m);
});
test("Step 2: parity", () => {
  assert.match(OUTPUT, /^Parity: true,true,false,true$/m);
});
test("Step 3: combined message", () => {
  assert.match(OUTPUT, /^Square: 25 \| Even: true$/m);
});
