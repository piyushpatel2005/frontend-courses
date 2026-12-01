test("Step 1: build a reversed copy", () => {
  assert.match(
    OUTPUT,
    /^reversed: 3,2,1 \| c,b,a \| \[\]$/m,
    "Collect from the last present index down to zero, including an empty input.",
  );
  assert.match(
    OUTPUT,
    /^original: 1,2,3$/m,
    "Build a new result array; do not reverse the original array in place.",
  );
});
