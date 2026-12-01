test("Step 1: combine duration lookup and artist count", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Playlist: 203 | 2 / 0 | 1 / unknown | 0"),
    true,
    "Expected `Playlist: 203 | 2 / 0 | 1 / unknown | 0`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
