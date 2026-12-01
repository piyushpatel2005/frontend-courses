test("Step 1: initial number: 5", () => {
  assert.match(
    OUTPUT,
    new RegExp("^initial\\ number:\\ 5$", "m"),
    "Expected a complete line: `initial number: 5`",
  );
});

test("Step 2: updated number: 8", () => {
  assert.match(
    OUTPUT,
    new RegExp("^updated\\ number:\\ 8$", "m"),
    "Expected a complete line: `updated number: 8`",
  );
});
