test("Document language is English", () => {
  const el = document.querySelector("html");
  assert.exists(el, "Add lang=\"en\" to the existing <html> opening tag.");
  assert.equal(el.getAttribute("lang") === "en", true, "Add lang=\"en\" to the existing <html> opening tag.");
});

test("Document title describes the page", () => {
  const el = document.querySelector("head title");
  assert.exists(el, "Set the empty <title> text to Opening hours inside the head.");
  assert.equal(el.textContent.trim() === "Opening hours", true, "Set the empty <title> text to Opening hours inside the head.");
});
