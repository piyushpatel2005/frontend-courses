test("Step 1: Flatten exactly one level", () => {
  assert.equal(
    OUTPUT.trim(),
    "Flat: [1,2,3,4] | source: [[1,2],[],[3,4]] | copy: true\nAfter edit: [[1,2],[],[3,4]]\nOne level: [1,[2,3]]\nMixed: [1,2,3]\nEmpty: 0 | copy: true",
  );
});
