test("Step 1: calculate the remaining amount", () => {
  assert.match(OUTPUT, /^remaining: 36$/m, "Subtract `used` from `total`.");
});
test("Step 2: calculate each share", () => {
  assert.match(OUTPUT, /^per group: 6$/m, "Divide `remaining` by `groups`.");
});
