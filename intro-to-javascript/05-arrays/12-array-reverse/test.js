test("Step 1: Reverse without sorting or mutating the source", () => {
  assert.equal(
    OUTPUT.trim(),
    "Reversed: 2,4,12,3 | Source: 3,12,4,2\nWords: last,first\nSingle: 7\nEmpty: 0",
  );
});
