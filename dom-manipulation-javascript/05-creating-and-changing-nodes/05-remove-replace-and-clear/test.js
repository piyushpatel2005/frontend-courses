test("Removes only the supplied node and can repeat safely", () => {
  const parent = document.createElement("ul");
  const before = document.createElement("li"), target = document.createElement("li"), after = document.createElement("li");
  target.textContent = "Old note";
  parent.append(before, target, after);
  removeNotice(target);
  assert.equal(target.parentNode, null, "Detach the target");
  assert.equal(parent.children.length, 2, "Keep both neighbors");
  assert.equal(parent.firstElementChild, before);
  assert.equal(parent.lastElementChild, after);
  assert.equal(target.textContent, "Old note", "Removal does not erase the node");
  removeNotice(target);
  parent.append(target);
  removeNotice(target);
  assert.equal(target.parentNode, null, "Remove the reinserted node too");
  assert.equal(parent.children.length, 2);
});
