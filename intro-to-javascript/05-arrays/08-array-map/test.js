test("Step 1: Transform every number without mutation", () => {
  assert.equal(
    OUTPUT.trim(),
    "Doubled: 2,4,6\nSource: 1,2,3\nOther: 0,-8,10\nEmpty: 0",
  );
});
