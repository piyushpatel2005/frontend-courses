test("Step 1: increment exact BigInt values", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Next IDs: bigint|9007199254740994|9007199254740995|1|-1",
    ),
    true,
    "Expected `Next IDs: bigint|9007199254740994|9007199254740995|1|-1`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
