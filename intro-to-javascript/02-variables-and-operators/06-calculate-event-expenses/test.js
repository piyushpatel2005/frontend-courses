test("Step 1: convert admission", () => {
  assert.match(
    OUTPUT,
    /^admission: 18 number$/m,
    "Convert `admissionText` and keep its supplied value-and-type log.",
  );
});
test("Step 2: convert refreshments", () => {
  assert.match(
    OUTPUT,
    /^refreshment: 4 number$/m,
    "Convert `refreshmentText` to a number, not quoted digits.",
  );
});
test("Step 3: convert the fee", () => {
  assert.match(
    OUTPUT,
    /^fee: 6 number$/m,
    "Convert the supplied `feeText` before using the fee in the total.",
  );
});
test("Step 4: inspect the per-guest sum", () => {
  assert.match(
    OUTPUT,
    /^per guest: 22$/m,
    "Add a `per guest:` log for the sum of the two converted guest charges.",
  );
});
test("Step 5: calculate the complete expense", () => {
  assert.match(
    OUTPUT,
    /^expense total: 72$/m,
    "Multiply the grouped guest charges by `guests`, then add one service fee.",
  );
});
