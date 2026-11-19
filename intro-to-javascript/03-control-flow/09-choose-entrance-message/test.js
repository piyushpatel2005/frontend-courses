test("Step 1: north", () => {
  assert.match(OUTPUT, /^North: Main entrance$/m);
});
test("Step 2: east", () => {
  assert.match(OUTPUT, /^East: Side entrance$/m);
});
test("Step 3: west", () => {
  assert.match(OUTPUT, /^West: Garden entrance$/m);
});
test("Step 4: fallback", () => {
  assert.match(OUTPUT, /^Other: Ask at reception,Ask at reception$/m);
});
