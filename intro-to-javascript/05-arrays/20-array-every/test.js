test("Step 1: Check all matching items", () => {
  assert.equal(
    OUTPUT.trim(),
    "Positive: true | source: 1,2,3\nZero: false\nNegative: false\nSingle: true\nEmpty: true",
  );
});
