test("Planting steps are ordered", () => {
  const el = document.querySelector("body > ol");
  assert.exists(el, "Under Planting steps, add one `<ol>` containing at least three non-empty `<li>` steps.");
  assert.equal(el.previousElementSibling?.textContent === "Planting steps" && el.children.length >= 3 && [...el.children].every(n=>n.tagName === "LI" && n.textContent.trim()), true, "Under Planting steps, add one `<ol>` containing at least three non-empty `<li>` steps.");
});

test("Supplies are unordered", () => {
  const el = document.querySelector("body > ul");
  assert.exists(el, "Under Supplies, add one `<ul>` containing at least three non-empty `<li>` items.");
  assert.equal(el.previousElementSibling?.textContent === "Supplies" && el.children.length >= 3 && [...el.children].every(n=>n.tagName === "LI" && n.textContent.trim()), true, "Under Supplies, add one `<ul>` containing at least three non-empty `<li>` items.");
});

test("Terms have descriptions", () => {
  const el = document.querySelector("body > dl");
  assert.exists(el, "Under Terms, add one `<dl>` with at least two non-empty `<dt>` terms, each immediately followed by a non-empty `<dd>` explanation.");
  assert.equal(el.previousElementSibling?.textContent === "Terms" && el.children.length >= 4 && el.children.length % 2 === 0 && [...el.children].every((n,i)=>n.tagName === (i%2 ? "DD":"DT") && n.textContent.trim()), true, "Under Terms, add one `<dl>` with at least two non-empty `<dt>` terms, each immediately followed by a non-empty `<dd>` explanation.");
});
