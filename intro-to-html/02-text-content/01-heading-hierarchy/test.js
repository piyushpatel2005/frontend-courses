test("Books is a section heading", () => {
  assert.equal([...document.querySelectorAll("body h2")].some(el => el.textContent.trim() === "Books"), true, "Use `h2` for Books");
});

test("Notes is a section heading", () => {
  assert.equal([...document.querySelectorAll("body h2")].some(el => el.textContent.trim() === "Notes"), true, "Use `h2` for Notes");
});
