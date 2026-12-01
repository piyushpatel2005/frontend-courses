test("Step 1: Keep all matching items", () => {
  assert.equal(
    OUTPUT.trim(),
    "Low: 3,1,3 | source: 8,3,5,1,3 | copy: true\nAfter edit: 8,3,5,1,3\nSigned: -2,-1\nNone: 0\nEmpty: 0 | copy: true",
  );
});
