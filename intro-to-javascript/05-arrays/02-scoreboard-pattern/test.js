test("Step 1: Average lists of different lengths", () => {
  assert.equal(
    OUTPUT.trim(),
    "Three: 75\nFour: 50\nSingle: 12\nZero: 0\nEmpty: null",
  );
});
