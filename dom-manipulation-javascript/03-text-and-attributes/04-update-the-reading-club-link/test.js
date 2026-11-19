test("Remove only the draft attribute, repeatedly", () => {
  const link = document.createElement("a");
  link.setAttribute("href", "#guide");
  link.setAttribute("aria-label", "Read the guide");
  link.textContent = "Guide";
  for (const value of ["yes", "false", ""]) {
    link.setAttribute("data-draft", value);
    clearDraft(link);
    clearDraft(link);
    assert.equal(link.getAttribute("data-draft"), null);
    assert.equal(link.getAttribute("href"), "#guide");
    assert.equal(link.getAttribute("aria-label"), "Read the guide");
    assert.equal(link.textContent, "Guide");
  }
  assert.equal(document.querySelector("#club-link").getAttribute("data-draft"), null);
});
