test("Extract part of a string: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: [\"bcd\",\"ab\",\"c\",\"\",\"\"]"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
