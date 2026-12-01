test("Check a basic address shape: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: true,true,false,false,false,false,false,false,true",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
