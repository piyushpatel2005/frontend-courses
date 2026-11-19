test("Step 1: Copy a range without changing the source", () => {
  assert.match(OUTPUT, /^Middle: 2,3,4 \| Source: 1,2,3,4,5$/m);
});
test("Step 2: Copy the whole array independently", () => {
  assert.match(OUTPUT, /^Copy after pop: 1,2,3,4 \| Source: 1,2,3,4,5$/m);
});
