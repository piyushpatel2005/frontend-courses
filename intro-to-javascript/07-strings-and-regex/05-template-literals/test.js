test("Build a multiline template: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: [\"Guest: Lee\\nSeat: C4\",\"Guest: Jo Lee\\nSeat: A1\"]",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
