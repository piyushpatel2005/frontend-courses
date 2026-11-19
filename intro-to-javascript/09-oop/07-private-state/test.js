test("Read each instance's current private count", () => {
  assert.equal(OUTPUT.trim(), "initial: 2 5\nafter one: 1 5\nempty: 0");
});
