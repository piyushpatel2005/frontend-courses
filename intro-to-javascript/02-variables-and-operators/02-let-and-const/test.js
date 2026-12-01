test("Step 1: add to the existing score", () => {
  assert.match(
    OUTPUT,
    /^initial score: 4$/m,
    "Keep the first checkpoint before the update so it still shows `initial score: 4`.",
  );
  assert.match(OUTPUT, /^score: 14$/m, "Add 10 to the supplied score of 4.");
});
