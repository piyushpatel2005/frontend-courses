test("Validate a time range: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: true,true,true,true,false,false,false,false,false,false,true",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
