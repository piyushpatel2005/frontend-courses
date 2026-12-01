test("Step 1: string name", () => {
  assert.match(
    OUTPUT,
    /^name: Mia string$/m,
    "Use the requested string `name`.",
  );
});
test("Step 2: numeric age", () => {
  assert.match(OUTPUT, /^age: 14 number$/m, "Use a number, not quoted digits.");
});
test("Step 3: boolean flag", () => {
  assert.match(
    OUTPUT,
    /^student: true boolean$/m,
    "Use the unquoted boolean `true`.",
  );
});
