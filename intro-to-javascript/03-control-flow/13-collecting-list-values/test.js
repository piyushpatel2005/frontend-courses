test("Step 1: build a reversed copy", () => {
  assert.match(OUTPUT, /^reversed: 3,2,1 \| c,b,a \| \[\]$/m);
  assert.match(OUTPUT, /^original: 1,2,3$/m);
});
