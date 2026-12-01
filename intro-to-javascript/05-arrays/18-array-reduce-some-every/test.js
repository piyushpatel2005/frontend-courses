test("Step 1: Accumulate from an initial value", () => {
  assert.equal(
    OUTPUT.trim(),
    "Total: 30 | source: 5,10,15\nInitial: 15\nSigned: 5\nSingle: 11\nEmpty: 9",
  );
});
