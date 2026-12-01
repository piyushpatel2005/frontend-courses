test("Step 1: Read named properties", () => {
  assert.equal(
    OUTPUT.trim().split("\n").includes("Names: Jordan Lee | Ari Chen"),
    true,
  );
  assert.equal(
    OUTPUT.trim()
      .split("\n")
      .includes("Name source: Jordan | Lee | JavaScript"),
    true,
  );
});

test("Step 2: Use a local alias", () => {
  assert.equal(
    OUTPUT.trim().split("\n").includes("Courses: JavaScript | CSS"),
    true,
  );
  assert.equal(
    OUTPUT.trim()
      .split("\n")
      .includes("Course source: Jordan | Lee | JavaScript"),
    true,
  );
});
