test("Step 1: include the capacity boundary", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 1: true"),
    true,
    "Use an inclusive capacity comparison: a booking at capacity is full.",
  );
});

test("Step 2: compare the original types", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 2: false"),
    true,
    "The original text and number are not strictly equal.",
  );
});

test("Step 3: compare after explicit conversion", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 3: true"),
    true,
    "Convert the scanned text before comparing it with the numeric booking.",
  );
});
