test("Step 1: Sum every row, including empty and unequal rows", () => {
  assert.match(OUTPUT, /^Sums: 45,6,0,-2$/m);
});
test("Step 2: Read matching row and column indices", () => {
  assert.match(OUTPUT, /^Diagonals: 1,5,9 \| 4,8 \| 6 \| 0$/m);
});
