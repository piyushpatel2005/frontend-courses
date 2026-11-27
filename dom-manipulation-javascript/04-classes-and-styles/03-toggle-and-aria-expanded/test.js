test("Toggle result keeps all panel states synchronized", () => {
  const panel = document.querySelector("#route-details");
  const button = document.querySelector("#route-toggle");
  const before = [panel.className, panel.hidden, button.getAttribute("aria-expanded")];
  try {
    panel.classList.remove("is-open");
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    for (const open of [true, false, true, false]) {
      button.click();
      assert.equal(panel.classList.contains("is-open"), open, "Toggle the class on every click");
      assert.equal(panel.classList.contains("note"), true, "Keep `note`");
      assert.equal(panel.hidden, !open, "Use the returned boolean");
      assert.equal(button.getAttribute("aria-expanded"), String(open), "Keep expanded state synchronized");
    }
  } finally {
    panel.className = before[0]; panel.hidden = before[1];
    button.setAttribute("aria-expanded", before[2]);
  }
});
