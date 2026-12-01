test("Truthiness and combined conditions: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 1: false"),
    true,
    "Both ticket and open door are required; the closed door makes entry false.",
  );
});

test("Truthiness and combined conditions: 2", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 2: true"),
    true,
    "Either source of help is enough; the available volunteer makes this true.",
  );
});

test("Truthiness and combined conditions: 3", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Step 3: true"),
    true,
    "Reverse the supplied false doorOpen value with NOT.",
  );
});
