test("Step 1: convert the amount to text", () => {
  assert.match(OUTPUT, /^text: 47 string$/m);
  assert.match(OUTPUT, /^original: 47 number$/m);
});
