const text = el => (el?.textContent || "").replace(/\s+/g, " ").trim();

test("Link target is unique", () => {
  const el = document.querySelector("h2#supplies");
  assert.exists(el, "Add `id=\"supplies\"` to the Supplies heading so the existing link has a unique target.");
  assert.equal(document.querySelectorAll("[id=supplies]").length === 1, true, "Add `id=\"supplies\"` to the Supplies heading so the existing link has a unique target.");
});

test("Both containers share a class", () => {
  const cards=[...document.querySelectorAll("body > div.card")];assert.equal(cards.length,2,"Label both supplied `div`s card");
});

test("Notebook has a second class", () => {
  const el = document.querySelector("body > div.card.featured");
  assert.exists(el, "Give the Notebook `div` a second `class`, `featured`, while keeping `card`.");
  assert.equal(text(el) === "Notebook", true, "Give the Notebook `div` a second `class`, `featured`, while keeping `card`.");
});
