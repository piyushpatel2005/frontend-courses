test("document has a meaningful title", () => {
  const title = document.querySelector("head title");
  assert.exists(title, "Use the supplied `<title>` in `<head>`");
  assert.notEqual(title.textContent.trim(), "", "Give the `<title>` some text");
});

test("body has exactly one h1 heading", () => {
  const headings = document.querySelectorAll("body h1");
  assert.equal(headings.length, 1, "Add exactly one non-empty `<h1>` in the `body`");
  assert.notEqual(headings[0].textContent.trim(), "", "Write a heading");
});

test("body has a paragraph with content", () => {
  const paragraph = document.querySelector("body p");
  assert.exists(paragraph, "Add a `<p>` element in the `body`");
  assert.notEqual(paragraph.textContent.trim(), "", "Write a paragraph description");
});

test("comment appears before the heading", () => {
  const heading = document.querySelector("body h1");
  assert.exists(heading, "Add the heading first");
  let node = heading.previousSibling;
  while (node && node.nodeType === 3 && !node.textContent.trim()) node = node.previousSibling;
  assert.equal(node?.nodeType, 8, "Add a comment immediately above the `<h1>`");
  assert.equal(/^\s*TODO:\s*Step/i.test(node.textContent), false, "Write your own source note, not a supplied TODO marker");
  assert.notEqual(node.textContent.trim(), "", "Write a source note in the comment");
});