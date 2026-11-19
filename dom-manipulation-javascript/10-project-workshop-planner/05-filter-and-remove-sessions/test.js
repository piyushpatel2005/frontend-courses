test("Remove the clicked entry from state while filtered", () => {
  const saved = [...holds];
  const value = query.value;
  try {
    holds.splice(0, holds.length, "Hidden", "Cloud", "Cloud");
    query.value = "cloud";
    render();
    list.children[2].querySelector("button").click();
    assert.equal(holds.length, 2);
    assert.equal(holds[0], "Hidden");
    assert.equal(holds[1], "Cloud");
    query.value = "";
    query.dispatchEvent(new Event("input", { bubbles: true }));
    assert.equal(list.children.length, 2);
    assert.equal(list.children[0].hidden, false);
    list.children[1].querySelector("button").click();
    assert.equal(holds.length, 1);
    assert.equal(holds[0], "Hidden");
    assert.equal(count.textContent, "1 holds shown");
  } finally {
    holds.splice(0, holds.length, ...saved);
    query.value = value;
    render();
  }
});
