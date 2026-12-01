test("Step 1: convert the numeric text", () => {
  assert.match(OUTPUT, /^price: 29 number$/m, "Store the numeric `price`.");
  assert.match(
    OUTPUT,
    /^with fee: 32$/m,
    "The converted `price` must support addition.",
  );
});
