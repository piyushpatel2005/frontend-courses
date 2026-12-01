test("Step 1: stop when the ticket is found", () => {
  assert.match(
    OUTPUT,
    /^found: 35$/m,
    "Keep the target and saved match unchanged.",
  );
  assert.match(
    OUTPUT,
    /^visited: 2$/m,
    "Stop after the matching second ticket rather than visiting the remaining entry.",
  );
});
