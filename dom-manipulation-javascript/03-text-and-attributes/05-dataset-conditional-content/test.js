test("Read the exact data-status value", () => {
  const card = document.createElement("section");
  for (const value of ["open", "closed", "false", "0", "", "open"]) {
    card.dataset.status = value;
    assert.equal(readStatus(card), value);
  }
  card.removeAttribute("data-status");
  assert.equal(readStatus(card), undefined);
  assert.text(document.querySelector("#garden-message"), "Garden visits are open today.");
});
