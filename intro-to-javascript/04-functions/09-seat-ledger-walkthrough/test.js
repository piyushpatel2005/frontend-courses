test("Step 1: refuse without subtracting", () => {
  assert.match(OUTPUT, /^Seats left: 0 \| Sold out \| Sold out$/m);
  assert.match(OUTPUT, /^Sold out$/m);
});
