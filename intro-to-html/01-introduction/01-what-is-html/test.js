test("Heading has text", () => {
  const el = document.querySelector("body h1");
  assert.exists(el, "Fill the `h1` with a page heading.");
  assert.equal(el.textContent.trim() !== "", true, "Fill the `h1` with a page heading.");
});

test("Paragraph has text", () => {
  const el = document.querySelector("body p");
  assert.exists(el, "Fill the paragraph with a non-empty text.");
  assert.equal(el.textContent.trim() !== "", true, "Fill the paragraph with a non-empty text.");
});
