test("loan options share a labeled group", () => {
  const select = document.querySelector("form select#request");
  const group = [...(select?.querySelectorAll(":scope > optgroup") || [])].find(g => g.label === "Loans");
  assert.exists(group, "Add an `optgroup` labeled Loans");
  assert.equal([...group.children].map(o => o.value+":"+o.textContent.trim()).join("|"), "loan:Borrow a book|renew:Renew a loan", "Put Borrow and Renew under Loans in order");
});
test("event options share a labeled group", () => {
  const select = document.querySelector("form select#request");
  const group = [...(select?.querySelectorAll(":scope > optgroup") || [])].find(g => g.label === "Events");
  assert.exists(group, "Add an `optgroup` labeled Events");
  assert.equal([...group.children].map(o => o.value+":"+o.textContent.trim()).join("|"), "event:Book club|class:Reading class", "Put Book club and Reading class under Events in order");
});
