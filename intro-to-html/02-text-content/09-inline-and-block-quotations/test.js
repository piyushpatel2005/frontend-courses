test("Short quotation stays in its sentence", () => {
  const el = document.querySelector("body > p q");
  assert.exists(el, "In the first paragraph, wrap only Return books here. with `<q>`.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "Return books here.", true, "In the first paragraph, wrap only Return books here. with `<q>`.");
});

test("Standalone quotation contains a paragraph", () => {
  const el = document.querySelector("body > blockquote > p");
  assert.exists(el, "Wrap the entire second paragraph in a `<blockquote>` so the paragraph is inside the quotation.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "Please return borrowed books before closing time.", true, "Wrap the entire second paragraph in a `<blockquote>` so the paragraph is inside the quotation.");
});
