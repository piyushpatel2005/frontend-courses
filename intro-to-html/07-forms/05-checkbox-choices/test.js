test("Paper is an independent choice", () => {
  const el = document.querySelector("form label input[type=\"checkbox\"][name=\"supplies\"][value=\"paper\"]");
  assert.exists(el, "Add a checkbox inside a visible wrapping label, with `name=\"supplies\"` and `value=\"paper\"`.");
  assert.equal(el.labels.length > 0 && el.labels[0].textContent.trim() !== "" && !el.disabled, true, "Add a checkbox inside a visible wrapping label, with `name=\"supplies\"` and `value=\"paper\"`.");
});

test("Pens is an independent choice", () => {
  const el = document.querySelector("form label input[type=\"checkbox\"][name=\"supplies\"][value=\"pens\"]");
  assert.exists(el, "Add another labeled checkbox with `name=\"supplies\"` and `value=\"pens\"`.");
  assert.equal(el.labels.length > 0 && el.labels[0].textContent.trim() !== "" && !el.disabled, true, "Add another labeled checkbox with `name=\"supplies\"` and `value=\"pens\"`.");
});
