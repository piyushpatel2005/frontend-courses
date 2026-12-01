test("Step 1: choose both labels", () => {
  assert.match(
    OUTPUT,
    /^labels: Enter,Wait$/m,
    "Place the true-case label after ? and the false-case label after the colon.",
  );
});
