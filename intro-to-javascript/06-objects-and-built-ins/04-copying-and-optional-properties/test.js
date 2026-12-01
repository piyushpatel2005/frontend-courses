test("Step 1: Copy and override an object", () => {
  assert.equal(
    OUTPUT.trim(),
    "Copy: Evening | 0 | Morning | true\nNested shared: true\nAfter edit: Morning\nOther: New | 7\nEmpty: First",
  );
});
