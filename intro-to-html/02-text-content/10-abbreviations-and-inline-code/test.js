test("Abbreviation has its expansion", () => {
  const el = document.querySelector("body p abbr");
  assert.exists(el, "Wrap FAQ in `<abbr title=\"Frequently asked questions\">`.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "FAQ" && el.getAttribute("title") === "Frequently asked questions", true, "Wrap FAQ in `<abbr title=\"Frequently asked questions\">`.");
});

test("Command is marked as code", () => {
  const el = document.querySelector("body p code");
  assert.exists(el, "Wrap only the command `ls` in `code`.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "ls", true, "Wrap only the command `ls` in `code`.");
});
