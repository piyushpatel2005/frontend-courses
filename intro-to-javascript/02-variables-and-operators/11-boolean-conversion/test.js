test("Step 1: convert zero", () => {
  assert.match(
    OUTPUT,
    /^count flag: false boolean$/m,
    "Convert numeric zero to the boolean `false`, not the string `\"false\"`.",
  );
});
test("Step 2: convert nonempty text", () => {
  assert.match(
    OUTPUT,
    /^text flag: true boolean$/m,
    "The supplied text is nonempty, so its Boolean conversion is `true`.",
  );
});
