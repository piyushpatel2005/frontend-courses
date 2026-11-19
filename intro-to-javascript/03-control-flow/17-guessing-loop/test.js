test("Step 1: stop when the ticket is found", () => {
  assert.match(OUTPUT, /^found: 35$/m);
  assert.match(OUTPUT, /^visited: 2$/m);
});
