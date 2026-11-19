test("Step 1: Recognize arrays, including empty arrays", () => {
  assert.equal(OUTPUT.trim(), "Populated: true\nEmpty: true\nText: false\nNumber: false\nNull: false\nUndefined: false");
});
