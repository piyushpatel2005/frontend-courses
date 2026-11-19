test("Heading has text", () => {
  const el = document.querySelector("body h1");
  assert.exists(el, "Fill the empty <h1> with a non-empty page heading.");
  assert.equal(el.textContent.trim() !== "", true, "Fill the empty <h1> with a non-empty page heading.");
});

test("Paragraph has text", () => {
  const el = document.querySelector("body p");
  assert.exists(el, "Fill the empty <p> with a non-empty description of the page.");
  assert.equal(el.textContent.trim() !== "", true, "Fill the empty <p> with a non-empty description of the page.");
});
