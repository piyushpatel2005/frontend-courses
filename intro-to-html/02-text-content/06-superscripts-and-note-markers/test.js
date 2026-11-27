test("Area has an exponent", () => {
  const el = document.querySelector("body p:nth-of-type(1) sup");
  assert.exists(el, "Wrap only the 2 in m2 with `sup`.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "2" && el.parentElement.textContent.replace(/\s+/g, " ").trim() === "Area is measured in m2.", true, "Wrap only the 2 in m2 with `sup`.");
});

test("Note has a raised marker", () => {
  const el = document.querySelector("body p:nth-of-type(2) sup");
  assert.exists(el, "Wrap only the note marker [1] with `sup`.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "[1]" && el.parentElement.textContent.replace(/\s+/g, " ").trim() === "See the note[1].", true, "Wrap only the note marker [1] with `sup`.");
});
