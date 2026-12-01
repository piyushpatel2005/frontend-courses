test("Step 1: read the second entry", () => {
  assert.match(
    OUTPUT,
    /^second: 9$/m,
    "Read index 1 for the second entry; array indexes start at zero.",
  );
});
test("Step 2: read the length", () => {
  assert.match(
    OUTPUT,
    /^size: 3$/m,
    "Read the length property, which counts entries rather than naming the final index.",
  );
});
