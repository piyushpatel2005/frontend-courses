test("Step 1: Combine lists in order and preserve inputs", () => {
  assert.equal(
    OUTPUT.trim(),
    "Combined: 2,4,6\nSources before pop: 2,4 | 6\nSources: 2,4 | 6\nEmpty first: 9\nEmpty second: 7\nBoth empty: 0",
  );
});
