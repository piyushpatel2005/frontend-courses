test("Step 1: Map into a flat list", () => {
  assert.equal(
    OUTPUT.trim(),
    "Pairs: [2,4,6,12,1,2] | source: 2,6,1\nAfter edit: 2,6,1\nSigned: [-3,-6,0,0,4,8]\nSingle: [8,16]\nEmpty: []",
  );
});
