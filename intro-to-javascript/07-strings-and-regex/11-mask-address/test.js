test("Repeat a masking character: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: a****@example.test|b**@domain.test|a@b.test|a*@c.test",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
