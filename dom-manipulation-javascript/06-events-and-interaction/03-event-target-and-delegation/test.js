test("Reads the target and finds its nearest removal button", () => {
  const row = document.createElement("li"), button = document.createElement("button"), span = document.createElement("span"), nested = document.createElement("strong");
  button.dataset.remove = ""; span.append(nested); button.append(span); row.append(button);
  for (const target of [nested, span, button]) {
    assert.equal(findRemoveButton({target, currentTarget: row}), button, "Find the button from the clicked element");
  }
  assert.equal(findRemoveButton({target: row, currentTarget: row}), null, "Ignore plain row clicks");
  button.removeAttribute("data-remove");
  assert.equal(findRemoveButton({target: span, currentTarget: row}), null, "Require the `data-remove` marker");
  button.dataset.remove = "";
  assert.equal(findRemoveButton({target: nested, currentTarget: row}), button, "Read the current target structure each time");
});
