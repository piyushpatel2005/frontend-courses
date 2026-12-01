test("Step 1: queue: 18 string", () => {
  assert.match(
    OUTPUT,
    /^queue: 18 string$/m,
    "Inspect the original field with `typeof`.",
  );
});
test("Step 2: seats: 6 number", () => {
  assert.match(
    OUTPUT,
    /^seats: 6 number$/m,
    "Inspect the original field with `typeof`.",
  );
});
test("Step 3: gate: true boolean", () => {
  assert.match(
    OUTPUT,
    /^gate: true boolean$/m,
    "Inspect the original field with `typeof`.",
  );
});
