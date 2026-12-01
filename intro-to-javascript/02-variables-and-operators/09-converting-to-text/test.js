test("Step 1: convert the amount to text", () => {
  assert.match(
    OUTPUT,
    /^text: 47 string$/m,
    "Store the text returned by `String(amount)` in `amountText`.",
  );
  assert.match(
    OUTPUT,
    /^original: 47 number$/m,
    "Keep the original `amount` and its supplied log unchanged.",
  );
});
