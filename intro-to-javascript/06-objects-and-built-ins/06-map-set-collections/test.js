test("Step 1: construct a keyed lookup", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Lookup: true|3|5|9|11|0"),
    true,
    "Expected `Lookup: true|3|5|9|11|0`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});

test("Step 2: update and read the supplied Map", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Updated lookup: 0|8|0|8|2"),
    true,
    "Expected `Updated lookup: 0|8|0|8|2`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
