test("Check shelf labels: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("CHECK 1: [\"B-07\",\"C-12\",\"B -07\",\"\"]"),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});

test("Check shelf labels: 2", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 2: true,true,true,true,false,false,false,false,false,false,false,false,true",
    ),
    true,
    "Check the supplied `CHECK 2` line.",
  );
});
