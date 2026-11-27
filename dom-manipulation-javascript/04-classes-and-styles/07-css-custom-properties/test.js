test("Warm accent changes the shared custom property", () => {
  const card = document.querySelector("#stall-card");
  const status = document.querySelector("#accent-status");
  const before = [card.getAttribute("style"), status.textContent];
  try {
    for (const color of ["red", "purple", "#b54435"]) {
      card.style.setProperty("--accent", color);
      document.querySelector("#warm-accent").click();
      assert.equal(card.style.getPropertyValue("--accent").trim(), "#b54435", "Set `--accent` to the requested hex value inline");
      assert.equal(getComputedStyle(card).borderTopColor, "rgb(181, 68, 53)", "Change the border");
      assert.equal(getComputedStyle(card.querySelector(".badge")).backgroundColor, "rgb(181, 68, 53)", "Change the inherited badge color");
    }
  } finally {
    if (before[0] === null) card.removeAttribute("style"); else card.setAttribute("style", before[0]);
    status.textContent = before[1];
  }
});
