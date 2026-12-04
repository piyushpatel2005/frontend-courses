test("Message has a labeled multiline control", () => {
  const el = document.querySelector("form textarea#message");
  assert.exists(el, "Add an initially empty `<textarea>` with `id=\"message\"`, `name=\"message\"`, and `rows=\"4\"`.");
  assert.equal(el.name === "message" && el.rows === 4 && el.defaultValue === "" && el.labels.length > 0, true, "Add an initially empty `<textarea>` with `id=\"message\"`, `name=\"message\"`, and `rows=\"4\"`.");
});
