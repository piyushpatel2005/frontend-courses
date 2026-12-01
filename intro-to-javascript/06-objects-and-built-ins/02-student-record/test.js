test("Step 1: Update the original score", () => {
  assert.equal(
    OUTPUT.trim().split("\n").includes("Score: Riley | JavaScript | 92"),
    true,
  );
  assert.equal(OUTPUT.trim().split("\n").includes("Zero: Ari | 0"), true);
});

test("Step 2: Add or replace status", () => {
  assert.equal(
    OUTPUT.trim().split("\n").includes("Added: Lee | 80 | enrolled"),
    true,
  );
  assert.equal(
    OUTPUT.trim().split("\n").includes("Replaced: Sam | enrolled"),
    true,
  );
});
