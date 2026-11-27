test("page has exactly one h1 heading", () => {
  const headings = document.querySelectorAll("body h1");
  assert.equal(headings.length, 1, "Use exactly one `<h1>` heading");
  const h1 = headings[0];
  assert.notEqual(h1.textContent.trim(), "", "Write a heading");
});

test("page has a first paragraph with content", () => {
  const firstP = document.querySelector("body p");
  assert.exists(firstP, "Add a first `<p>` element");
  assert.notEqual(firstP.textContent.trim(), "", "Write content in the first paragraph");
});

test("page has a second paragraph with content", () => {
  const paragraphs = document.querySelectorAll("body p");
  assert.equal(paragraphs.length, 2, "Add exactly two `<p>` elements");
  const secondP = paragraphs[1];
  assert.notEqual(secondP.textContent.trim(), "", "Write content in the second paragraph");
});