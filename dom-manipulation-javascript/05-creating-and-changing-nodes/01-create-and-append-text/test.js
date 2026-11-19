test("Prepares a fresh detached text-only supply", () => {
  let previous = null;
  for (const label of ["Watering cans", "<b>Soil & seeds</b>", "", "  Gloves  "]) {
    const node = makeSupply(label);
    assert.equal(node?.tagName, "LI", "Return a list item");
    assert.equal(node.parentNode, null, "Return it before insertion");
    assert.equal(node.textContent, label, "Preserve the exact plain text");
    assert.equal(node.children.length, 0, "Do not parse labels as markup");
    assert.notEqual(node, previous, "Create a fresh node on each call");
    previous = node;
  }
});
