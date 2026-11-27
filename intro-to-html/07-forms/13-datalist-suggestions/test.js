test("Subject suggestions", () => {
  const el = document.querySelector("form datalist#subjects");
  assert.exists(el, "Add a `<datalist id=\"subjects\">` containing exactly three options with values History, Science, and Art.");
  assert.equal(document.querySelectorAll("[id=subjects]").length === 1 && [...el.options].map(o=>o.value).join("|") === "History|Science|Art", true, "Add a `<datalist id=\"subjects\">` containing exactly three options with values History, Science, and Art.");
});

test("Input connects to suggestions", () => {
  const el = document.querySelector("form input#subject");
  assert.exists(el, "Give the existing input `list=\"subjects\"` to connect it to those suggestions.");
  assert.equal(el.getAttribute("list") === "subjects" && el.list?.id === "subjects", true, "Give the existing input `list=\"subjects\"` to connect it to those suggestions.");
});
