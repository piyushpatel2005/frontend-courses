test("Named text input", () => {
  const el = document.querySelector("form input#visitor-name");
  assert.exists(el, "Add a text input with `id=\"visitor-name\"` and `name=\"visitor-name\"` after the existing label.");
  assert.equal(el.type === "text" && el.name === "visitor-name" && !el.disabled, true, "Add a text input with `id=\"visitor-name\"` and `name=\"visitor-name\"` after the existing label.");
});

test("Label connects to the field", () => {
  const el = document.querySelector("form label[for=\"visitor-name\"]");
  assert.exists(el, "Add `for=\"visitor-name\"` to that label to connect it to the input.");
  assert.equal(el.control === document.querySelector("input#visitor-name") && el.textContent.trim() !== "" && document.querySelectorAll("[id=visitor-name]").length === 1, true, "Add `for=\"visitor-name\"` to that label to connect it to the input.");
});
