test("Step 1: Recognize arrays, including empty arrays", () => {
  assert.equal(
    OUTPUT.trim().split("\n").slice(0, 6).join("\n"),
    "Populated: true\nEmpty: true\nText: false\nNumber: false\nNull: false\nUndefined: false",
  );
});
test("Step 2: Read the last item and handle an empty array", () => {
  assert.match(
    OUTPUT,
    /^Last: 8,0,undefined$/m,
    "Expected `Last: 8,0,undefined`; length counts items, not the last index.",
  );
});
test("Step 3: Update the existing array through shared names", () => {
  assert.match(
    OUTPUT,
    /^Updated: blue,amber \| Alias: blue,amber \| Same: true$/m,
  );
  assert.match(
    OUTPUT,
    /^Zero replacement: 0,4 \| Same: true$/m,
    "Zero is a valid replacement; update the original array and return it.",
  );
});
