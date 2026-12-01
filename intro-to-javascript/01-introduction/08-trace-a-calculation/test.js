test("Step 1: charge one fixed fee", () => {
  assert.equal(
    OUTPUT.trim(),
    "total: 41",
    "Multiply the session cost and count, then add one fee.",
  );
});
