test("Handle a parsing error: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|true|42|false|true|true|0"), true, "Check the supplied `CHECK 1` line.");
});
