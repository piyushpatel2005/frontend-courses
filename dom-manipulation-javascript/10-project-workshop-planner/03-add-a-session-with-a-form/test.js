test("Display submitted names as literal text", () => {
  const original = [...list.childNodes];
  const value = input.value;
  const message = status.textContent;
  try {
    for (const name of ["  <b>Wrench</b>  ", "Saw", "Saw"]) {
      input.value = name;
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      assert.equal(list.lastElementChild.textContent, name.trim());
      assert.equal(list.lastElementChild.children.length, 0);
    }
    assert.equal(list.children.length, original.filter(node => node.nodeType === Node.ELEMENT_NODE).length + 3);
    input.value = "   ";
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    assert.equal(list.children.length, original.filter(node => node.nodeType === Node.ELEMENT_NODE).length + 3);
  } finally {
    list.replaceChildren(...original);
    input.value = value;
    status.textContent = message;
  }
});
