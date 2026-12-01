test("Change string case: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: [\"HELLO WORLD\",\"hello world\"]|[\" ROOM 7 \",\" room 7 \"]|[\"\",\"\"]",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
