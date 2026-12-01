test("Collect pattern matches: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: [[\"3\",\"12\"],[\"007\",\"42\"],[\"2\",\"5\"],[],[]]",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
