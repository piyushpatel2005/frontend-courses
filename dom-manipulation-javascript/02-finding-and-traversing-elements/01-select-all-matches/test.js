test("Return all matches as a static NodeList", () => {
  const matches = findAll(".stall");
  assert.equal(matches instanceof NodeList, true);
  assert.equal(matches.length, 3);
  assert.equal(matches[0], document.querySelector(".stall"));
  assert.equal(findAll("h1")[0], document.querySelector("h1"));
  assert.equal(findAll(".missing").length, 0);
  const added = document.createElement("p");
  added.className = "stall";
  document.querySelector("main").append(added);
  try {
    assert.equal(matches.length, 3);
    assert.equal(findAll(".stall").length, 4);
  } finally { added.remove(); }
  assert.equal(findAll(".stall").length, 3);
});
