test("Step 1: count at least one attempt", () => {
  assert.match(
    OUTPUT,
    /^attempts: 1,1,3$/m,
    "The body must count one attempt even when the supplied limit is zero.",
  );
});
