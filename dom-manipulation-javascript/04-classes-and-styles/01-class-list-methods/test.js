test("Adds active repeatedly while preserving existing classes", () => {
  const card = document.querySelector("#programme");
  const before = card.getAttribute("class");
  try {
    for (const initial of ["note", "note extra", "note active extra"]) {
      card.setAttribute("class", initial);
      markProgramme();
      markProgramme();
      assert.equal(card.classList.contains("active"), true, "Add `active`");
      for (const name of initial.split(" ")) {
        assert.equal(card.classList.contains(name), true, "Preserve existing classes");
      }
    }
  } finally { card.setAttribute("class", before); }
});
