test("Step 1: add to the existing score", () => {
  assert.match(OUTPUT, /^score: 14$/m, "Add 10 to the supplied score of 4.");
});
