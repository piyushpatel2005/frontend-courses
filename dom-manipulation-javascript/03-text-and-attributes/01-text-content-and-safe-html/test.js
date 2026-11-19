test("Read descendant text without markup or mutation", () => {
  const p = document.createElement("p");
  p.innerHTML = 'Hello <strong>there</strong><span hidden> quietly</span>';
  const before = p.innerHTML;
  assert.equal(readText(p), "Hello there quietly");
  assert.equal(p.innerHTML, before);
  p.textContent = "<clouds>";
  assert.equal(readText(p), "<clouds>");
  p.textContent = "";
  assert.equal(readText(p), "");
  assert.equal(readText(document.querySelector("#board-note")), "I brought <seedlings> today");
});
