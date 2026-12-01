test("Function inputs and results: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 1: 17,3,12"),
    true,
    "Return the item cost plus one delivery fee, including when count is zero.",
  );
});

test("Function inputs and results: 2", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 2: 22"),
    true,
    "Store the result of calling the completed supplyCost function.",
  );
});
