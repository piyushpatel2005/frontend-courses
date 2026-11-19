test("Return live class membership", () => {
  const group = findLive("sighting");
  assert.equal(group instanceof HTMLCollection, true);
  assert.equal(group.length, 3);
  const empty = findLive("audit-sighting");
  assert.equal(empty.length, 0);
  const item = document.createElement("p");
  item.className = "audit-sighting";
  document.body.append(item);
  try {
    assert.equal(empty.length, 1);
    assert.equal(empty[0], item);
    item.className = "sighting";
    assert.equal(empty.length, 0);
    assert.equal(group.length, 4);
    item.className = "audit-sighting";
    assert.equal(empty.length, 1);
    assert.equal(group.length, 3);
  } finally { item.remove(); }
  assert.equal(empty.length, 0);
  assert.text(document.querySelector("#live-count"), "3");
  assert.text(document.querySelector("#static-count"), "2");
});
