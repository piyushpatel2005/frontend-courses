test("Step 1: Check any matching item", () => {
  assert.equal(
    OUTPUT.trim(),
    "Mixed: true | source: 12,17,21\nBoundary: true\nYounger: false\nAll: true\nEmpty: false",
  );
});
