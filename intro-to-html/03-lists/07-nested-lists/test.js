test("Tools contains its own list", () => {
  const el = document.querySelector("body > ul > li:first-child > ul");
  assert.exists(el, "Inside the existing Tools item, add a nested `<ul>` with exactly two `<li>` items: Trowel and Rake, in that order. Keep Seeds as the second top-level item.");
  assert.equal([...el.children].map(n=>n.tagName+":"+n.textContent.trim()).join("|") === "LI:Trowel|LI:Rake" && document.querySelector("body > ul > li:nth-child(2)")?.textContent.trim() === "Seeds", true, "Inside the existing Tools item, add a nested `<ul>` with exactly two `<li>` items: Trowel and Rake, in that order. Keep Seeds as the second top-level item.");
});
