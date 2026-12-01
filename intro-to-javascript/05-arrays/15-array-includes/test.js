test("Step 1: Check exact membership", () => {
  assert.equal(
    OUTPUT.trim(),
    "Present: true | source: 15,40,75\nAbsent: false\nType: false\nText: true\nCase: false\nZero: true\nEmpty: false",
  );
});
