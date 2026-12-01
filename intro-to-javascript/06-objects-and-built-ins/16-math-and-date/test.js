test("Step 1: return ceiling, floor and nearest", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Rounding: 5,4,4|-4,-5,-4|3,2,3|-2,-3,-2|8,8,8",
    ),
    true,
    "Expected `Rounding: 5,4,4|-4,-5,-4|3,2,3|-2,-3,-2|8,8,8`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});
