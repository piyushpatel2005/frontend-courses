test("Step 1: Select low stock", () => {
  assert.equal(
    OUTPUT.trim()
      .split("\n")
      .includes(
        "Low: [[\"Tea\",2],[\"Napkins\",4]] | [[\"Empty\",0]] | Empty: [] | Input: [[\"Tea\",2],[\"Cups\",8],[\"Napkins\",4],[\"Fruit\",10]]",
      ),
    true,
  );
});

test("Step 2: Order by numeric count", () => {
  assert.equal(
    OUTPUT.trim()
      .split("\n")
      .includes(
        "Order: [[\"Low\",2],[\"Medium\",12]] | Input: [[\"Medium\",12],[\"Low\",2]] | Empty: []",
      ),
    true,
  );
});

test("Step 3: Extract names", () => {
  assert.equal(
    OUTPUT.trim().split("\n").includes("Names: [\"Low\",\"Medium\"] | []"),
    true,
  );
});

test("Step 4: Total missing units", () => {
  assert.equal(OUTPUT.trim().split("\n").includes("Missing: 4,0,4"), true);
});

test("Step 5: Compose the complete plan", () => {
  assert.equal(
    OUTPUT.trim()
      .split("\n")
      .includes(
        "Plan: [[\"Low\",\"Medium\"],4] | Full: [[],0] | Empty: [[],0] | Input: [[\"Medium\",3],[\"Low\",1]]",
      ),
    true,
  );
  assert.equal(
    OUTPUT.trim()
      .split("\n")
      .includes(
        "Pantry: [[\"Tea\",\"Napkins\"],6] | Input: [[\"Tea\",2],[\"Cups\",8],[\"Napkins\",4],[\"Fruit\",10]]",
      ),
    true,
  );
});
