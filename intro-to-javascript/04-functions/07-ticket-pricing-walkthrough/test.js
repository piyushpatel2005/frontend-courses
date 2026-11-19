test("Step 1: default only missing arguments", () => {
  assert.match(OUTPUT, /^Mira: standard$/m);
  assert.match(OUTPUT, /^Omar: supporter$/m);
  assert.match(OUTPUT, /^Nia: standard$/m);
  assert.match(OUTPUT, /^Ari: null$/m);
});
