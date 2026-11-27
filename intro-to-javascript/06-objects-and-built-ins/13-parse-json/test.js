test("Read values from JSON text: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|0|2,3|42|false|true"), true, "Check the supplied `CHECK 1` line.");
});
