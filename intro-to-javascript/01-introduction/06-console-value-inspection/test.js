test("Step 1: inspect the labeled value", () => {
  assert.equal(
    OUTPUT.trim(),
    "count: 7 string",
    "Print the label, value, and type together.",
  );
});
