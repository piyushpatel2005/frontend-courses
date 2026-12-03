test("Tools contains its own list", () => {
  const el = document.querySelector("body > ul > li:first-child > ul");
  assert.exists(el, "Inside the existing Tools item, add a nested `<ul>` with exactly two `<li>` items: Milk and Eggs, in that order.");
  assert.equal([...el.children].map(n => n.tagName + ":" + n.textContent.trim()).join("|") === "LI:Milk|LI:Eggs" && document.querySelector("body > ul > li:nth-child(2)")?.textContent.trim() === "Pay bills", true, "Inside the existing 'Buy grocries' item, add a nested `<ul>` with exactly two `<li>` items: Milk and Eggs.");
});
