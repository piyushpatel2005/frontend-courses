test("Format a reminder: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: [\"Hi Maya, Field Guide is ready. Pick it up by Friday.\",\"Hi Jo Lee,   Notes   is ready. Pick it up by noon.\"]",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
