test("Third supply belongs to the list", () => {
  const el = document.querySelector("body ul > li:nth-child(3)");
  assert.exists(el, "Add a third `<li>` containing Plant labels inside the existing `<ul>`, after Watering can.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "Plant labels", true, "Add a third `<li>` containing Plant labels inside the existing `<ul>`, after Watering can.");
});
