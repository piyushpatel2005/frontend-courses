test("Instruction has importance", () => {
  const el = document.querySelector("body p strong");
  assert.exists(el, "Wrap only 'must not' in `<strong>`.");
  assert.equal(el.textContent.trim() === "must not", true, "Wrap only 'must not' in `<strong>`.");
});

test("Today has stress emphasis", () => {
  const el = document.querySelector("body p em");
  assert.exists(el, "Wrap only today in <em>.");
  assert.equal(el.textContent.trim() === "today", true, "Wrap only today in <em>.");
});
