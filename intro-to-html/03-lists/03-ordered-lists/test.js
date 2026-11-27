test("Instructions use an ordered sequence", () => {
  const el = document.querySelector("body > ol");
  assert.exists(el, "Change the list container from `<ul>` to `<ol>`, keeping Open the file before Read the contents.");
  assert.equal([...el.children].map(n=>n.textContent.trim()).join("|") === "Open the file|Read the contents" && [...el.children].every(n=>n.tagName==="LI"), true, "Change the list container from `<ul>` to `<ol>`, keeping Open the file before Read the contents.");
});
