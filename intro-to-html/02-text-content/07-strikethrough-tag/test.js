test("Outdated day is marked", () => {
  const el = document.querySelector("body p s");
  assert.exists(el, "Wrap only 'Monday' in `s` to mark the outdated opening day. Leave Tuesday outside the wrapper.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "Monday" && el.parentElement.textContent.replace(/\s+/g, " ").trim() === "Open on: Monday Tuesday.", true, "Wrap only Monday in `s` to mark the outdated opening day. Leave Tuesday outside the wrapper.");
});
