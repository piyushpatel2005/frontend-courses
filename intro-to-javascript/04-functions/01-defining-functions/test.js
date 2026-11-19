test("Step 1: call each supplied formatter", () => {
  assert.match(OUTPUT, /^labels: Hello, Mira! \| Item: Folder$/m);
});
