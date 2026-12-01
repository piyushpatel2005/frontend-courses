test("Remove surrounding whitespace: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: [\"Jo Lee\",\"Ari\",\"\",\"Nia\",\"A  B\"]"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
