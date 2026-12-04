test("Second group has a name", () => {
  const el = document.querySelector("select#topic > optgroup:nth-of-type(2)");
  assert.exists(el, "Give the second `<optgroup>` the label Support.");
  assert.equal(el.getAttribute("label") === "Support", true, "Give the second `<optgroup>` the label Support.");
});
