test("Step 1: Sort numerically while preserving the inputs", () => {
  assert.equal(
    OUTPUT.trim(),
    "Sorted: 2,3,4,12 | Source: 3,12,4,2\nSigned: -2,-2,0,10 | Source: 0,-2,10,-2\nEmpty: 0",
  );
});
