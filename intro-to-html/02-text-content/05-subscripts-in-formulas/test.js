test("Formula has a subscript digit", () => {
  const el = document.querySelector("body p sub");
  assert.exists(el, "Wrap only the 2 in H2O with `<sub>`.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "2" && el.parentElement.textContent.replace(/\s+/g, " ").trim() === "Water is H2O.", true, "Wrap only the 2 in H2O with `sub`.");
});
