test("Step 1: accumulate the integers", () => {
  assert.match(
    OUTPUT,
    /^sums: 0,1,10$/m,
    "Start the total before the loop, include the limit, and return after all iterations.",
  );
});
