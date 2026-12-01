test("Step 1: Remove and return the final item", () => {
  assert.equal(
    OUTPUT.trim(),
    "Removed: third | Left: first,second\nSingle: 7 | Length: 0\nEmpty: undefined | Length: 0",
  );
});
