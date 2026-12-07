test("Page description is added", () => {
  const el = document.querySelector('head meta[name="description"]');
  assert.exists(el, "Add a `<meta name=\"description\">` in the `head`.");
  assert.equal((el.getAttribute("content") || "").trim().length >= 20, true, "Add a description of at least 20 characters.");
});

test("Page keywords are added", () => {
  const el = document.querySelector('head meta[name="keywords"]');
  assert.exists(el, "Add a `<meta name=\"keywords\">` in the `head`.");
  assert.equal((el.getAttribute("content") || "").split(",").filter(term => term.trim()).length > 0, true, "Add comma-separated keywords.");
});
