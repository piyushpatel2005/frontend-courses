test("Step 1: read UTC parts with a calendar month", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "UTC parts: 2024,5,6|2025,1,1|2024,12,31|2024,2,29",
    ),
    true,
    "Expected `UTC parts: 2024,5,6|2025,1,1|2024,12,31|2024,2,29`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
