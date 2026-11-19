test("Read element and text node types", () => {
  const label = document.querySelector("#room-label");
  for (const node of [label, label.firstChild, document.createTextNode(" "), document.createElement("p"), label]) {
    assert.equal(readNodeType(node), node.nodeType);
  }
  assert.equal(document.querySelector("#room-node-types").textContent, "1 / 3");
});
