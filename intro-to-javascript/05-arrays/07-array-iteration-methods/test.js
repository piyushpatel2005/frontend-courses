test("Step 1: Append labels in array order", () => {
  assert.equal(
    OUTPUT.trim(),
    "Labels: Start | Number: 1 | Number: 2 | Number: 3\nSource: 1,2,3\nOther: Number: 0 | Number: -2\nEmpty: Keep",
  );
});
