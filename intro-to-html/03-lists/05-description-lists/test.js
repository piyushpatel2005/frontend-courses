test("Term has its description", () => {
  const el = document.querySelector("body dl > dt + dd");
  assert.exists(el, "After the supplied `<dt>Compost</dt>`, add a `<dd>` containing Decomposed material that enriches soil. inside the existing list.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "Decomposed material that enriches soil.", true, "After the supplied `<dt>Compost</dt>`, add a `<dd>` containing Decomposed material that enriches soil. inside the existing list.");
});
