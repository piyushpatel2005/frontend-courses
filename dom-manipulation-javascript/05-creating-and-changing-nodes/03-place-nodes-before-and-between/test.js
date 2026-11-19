test("Positions the same node before a child or at the end", () => {
  const list = document.createElement("ul");
  const first = document.createElement("li"), last = document.createElement("li"), node = document.createElement("li");
  list.append(first, last);
  placeBefore(list, node, last);
  assert.equal(node.parentNode, list, "Insert into the supplied parent");
  assert.equal(node.nextElementSibling, last, "Insert before the anchor");
  assert.equal(list.firstElementChild, first, "Preserve other nodes");
  placeBefore(list, node, first);
  assert.equal(list.firstElementChild, node, "Move the existing node, do not clone it");
  placeBefore(list, node, null);
  assert.equal(list.lastElementChild, node, "Null means append");
  placeBefore(list, node, null);
  assert.equal(list.children.length, 3, "Repeated placement must not duplicate nodes");
  const empty = document.createElement("ul");
  placeBefore(empty, node, null);
  assert.equal(empty.firstElementChild, node, "Move into an empty parent");
  assert.equal(list.children.length, 2, "The old parent loses the moved node");
});
