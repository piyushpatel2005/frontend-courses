test("Find the status inside the supplied card", () => {
  for (const id of ["salad-card", "soup-card", "salad-card"]) {
    const card = document.querySelector(`#${id}`);
    assert.equal(findStatus(card), card.querySelector(".status"));
  }
  const empty = document.createElement("article");
  assert.equal(findStatus(empty), null);
  const status = document.createElement("p");
  status.className = "status";
  empty.append(status);
  assert.equal(findStatus(empty), status);
  status.remove();
  assert.equal(findStatus(empty), null);
  assert.text(document.querySelector("#soup-card .status"), "Ready to serve");
  assert.text(document.querySelector("#salad-card .status"), "In planning");
});
