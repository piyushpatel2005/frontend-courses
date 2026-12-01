test("Step 1: Find the first match", () => {
  assert.equal(
    OUTPUT.trim(),
    "First: 75 | source: 15,75,60,20\nBoundary: 51\nMissing: undefined\nZero: 0\nEmpty: undefined",
  );
});
