test("subsection has an h3 below the first h2", () => {
  const h3 = document.querySelector("body h3");
  assert.exists(h3, "Add a `<h3>` subsection");
  assert.notEqual(h3.textContent.trim(), "", "Name the subsection");
  assert.equal(h3.previousElementSibling, document.querySelector("body h2"), "Put `<h3>` below the first `<h2>`");
});

test("sub-topic has an h4 after h3", () => {
  const h4 = document.querySelector("body h4");
  assert.exists(h4, "Add a `<h4>` sub-topic");
  assert.notEqual(h4.textContent.trim(), "", "Name the sub-topic");
  assert.equal(h4.previousElementSibling?.tagName, "H3", "Put `<h4>` below `<h3>`");
});

test("detail has an h5 after h4", () => {
  const h5 = document.querySelector("body h5");
  assert.exists(h5, "Add a `<h5>` detail");
  assert.notEqual(h5.textContent.trim(), "", "Name the detail");
  assert.equal(h5.previousElementSibling?.tagName, "H4", "Put `<h5>` below `<h4>`");
});

test("fine detail has an h6 after h5", () => {
  const h6 = document.querySelector("body h6");
  assert.exists(h6, "Add a `<h6>` fine detail");
  assert.notEqual(h6.textContent.trim(), "", "Write the fine detail");
  assert.equal(h6.previousElementSibling?.tagName, "H5", "Put `<h6>` below `<h5>`");
});
