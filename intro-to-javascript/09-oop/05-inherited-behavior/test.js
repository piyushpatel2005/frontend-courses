test("Extend the inherited description", () => {
  assert.equal(
    OUTPUT.trim(),
    "Notice: Repairs in Room 2\nNotice: Collection in Hall",
  );
});
