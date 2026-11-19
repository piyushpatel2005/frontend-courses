test("Makes detached independent deep copies of the current source", () => {
  for (const label of ["Thyme", "<Mint>", ""]) {
    const source = document.createElement("li");
    source.className = "plant-card extra";
    const name = document.createElement("strong"); name.textContent = label;
    source.append(name, " Seed packet");
    const copy = copyCard(source), other = copyCard(source);
    assert.equal(copy?.tagName, "LI", "Return the cloned element");
    assert.notEqual(copy, source, "Do not return the original");
    assert.notEqual(copy, other, "Each call creates a new copy");
    assert.equal(copy.parentNode, null, "Keep the copy detached");
    assert.equal(copy.className, source.className, "Preserve attributes");
    assert.equal(copy.textContent, source.textContent, "Preserve nested text");
    assert.equal(copy.firstElementChild?.tagName, "STRONG", "Include descendants");
    copy.firstElementChild.textContent = "Changed";
    assert.equal(name.textContent, label, "Copied descendants are independent");
  }
});
