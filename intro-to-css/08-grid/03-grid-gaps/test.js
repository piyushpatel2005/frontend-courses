function near(a, b) {
  return Math.abs(a - b) < 1;
}
async function waitForLayout() {
  const deadline = performance.now() + 1500;
  while (!(
    innerWidth > 0 && document.body.getBoundingClientRect().height > 0
  )) {
    assert.equal(
      performance.now() < deadline,
      true,
      "Wait for the preview layout.",
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
test("Separate grid rows and columns with root-relative gaps", async () => {
  await waitForLayout();
  const grid = document.querySelector(".event-grid"),
    root = document.documentElement;
  assert.exists(grid, "Keep the supplied event grid.");
  const old = grid.getAttribute("style"),
    rootOld = root.getAttribute("style");
  try {
    for (const size of [16, 20]) {
      root.style.setProperty("font-size", size + "px", "important");
      for (const width of [320, 640]) {
        grid.style.setProperty("width", width + "px", "important");
        const style = getComputedStyle(grid),
          cards = Array.from(grid.children, (e) => e.getBoundingClientRect());
        assert.equal(cards.length, 3, "Keep all three supplied cards.");
        assert.equal(style.display, "grid", "Keep the supplied Grid layout.");
        assert.equal(
          near(parseFloat(style.rowGap), size) &&
            near(parseFloat(style.columnGap), size),
          true,
          "Use one root-relative rem for both gaps.",
        );
        assert.equal(
          near(cards[1].left - cards[0].right, size) &&
            near(cards[2].top - cards[0].bottom, size),
          true,
          "Separate both track directions by 1rem.",
        );
      }
    }
  } finally {
    grid.getAttribute("style");
    root.getAttribute("style");
    if (old === null) grid.removeAttribute("style");
    else grid.setAttribute("style", old);
    if (rootOld === null) root.removeAttribute("style");
    else root.setAttribute("style", rootOld);
  }
});
