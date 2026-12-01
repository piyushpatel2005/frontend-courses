test("Step 1: Read optional nested data", () => {
  assert.equal(
    OUTPUT.trim(),
    "Present: Oslo | source: Oslo\nMissing contact: Unknown\nNull contact: Unknown\nMissing city: Unknown\nNull city: Unknown\nEmpty city: []",
  );
});
