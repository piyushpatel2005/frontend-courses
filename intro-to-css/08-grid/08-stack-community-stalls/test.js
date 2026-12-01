// This exercise supports the supplied width query, not arbitrary media features.
// Submit cannot resize its opaque grading frame. Project only the query's
// active/inactive states through the native cascade and restore them in finally.
function authoredSheets() {
  return Array.from(
    document.querySelectorAll(
      'style[data-intercourses="user-css"], head style:not([data-intercourses])',
    ),
    (node) => node.sheet,
  ).filter(Boolean);
}
function widthQueries() {
  const queries = [];
  function visit(rules) {
    for (const rule of rules) {
      if (rule instanceof CSSMediaRule) {
        assert.equal(
          rule.conditionText.replace(/\s/g, "").toLowerCase(),
          "(max-width:36rem)",
          "For this exercise, keep the supplied max-width: 36rem query. Additional media conditions are outside this check.",
        );
        queries.push(rule);
      }
      if (rule.cssRules) visit(rule.cssRules);
    }
  }
  authoredSheets().forEach((sheet) => visit(sheet.cssRules));
  return queries;
}
function near(a, b) {
  return Math.abs(a - b) < 1.5;
}
async function waitForLayout() {
  const deadline = performance.now() + 1500;
  while (!(
    innerWidth > 0 && document.body.getBoundingClientRect().height > 0
  )) {
    assert.equal(
      performance.now() < deadline,
      true,
      "Wait for the preview layout before checking columns.",
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
test("Keep three base columns and one conditional narrow column", async () => {
  await waitForLayout();
  const sheet = document.querySelector(
    'style[data-intercourses="user-css"]',
  ).sheet;
  const sourceQuery = Array.from(sheet.cssRules).filter(
    (rule) =>
      rule instanceof CSSMediaRule &&
      rule.conditionText.replace(/\s/g, "").toLowerCase() ===
        "(max-width:36rem)",
  );
  assert.equal(
    sourceQuery.some((query) =>
      Array.from(query.cssRules).some(
        (rule) =>
          rule.selectorText
            ?.split(",")
            .map((x) => x.trim())
            .includes(".responsive-grid") &&
          rule.style.gridTemplateColumns === "1fr",
      ),
    ),
    true,
    "Put grid-template-columns: 1fr inside the supplied media query in style.css.",
  );
  const grid = document.querySelector(".responsive-grid");
  assert.exists(grid, "Keep the supplied responsive grid.");
  assert.equal(grid.children.length, 3, "Keep all three supplied cards.");
  const queries = widthQueries(),
    original = queries.map((rule) => rule.media.mediaText),
    oldStyle = grid.getAttribute("style");
  try {
    for (const narrow of [true, false]) {
      queries.forEach((rule) => {
        rule.media.mediaText = narrow ? "all" : "not all";
      });
      grid.style.setProperty("width", (narrow ? 320 : 640) + "px", "important");
      const box = grid.getBoundingClientRect(),
        cards = Array.from(grid.children, (card) =>
          card.getBoundingClientRect(),
        );
      assert.equal(
        getComputedStyle(grid).display,
        "grid",
        "Keep this container as a Grid layout.",
      );
      assert.equal(
        cards.every((card) => card.width > 0 && card.height > 0),
        true,
        "Keep the cards visible.",
      );
      if (narrow) {
        assert.equal(
          cards.every(
            (card, i) =>
              near(card.left, box.left) &&
              near(card.width, box.width) &&
              (i === 0 || card.top >= cards[i - 1].bottom),
          ),
          true,
          "The active narrow rule must stack all three cards in one column.",
        );
      } else {
        assert.equal(
          cards.every(
            (card) =>
              near(card.top, cards[0].top) && near(card.width, cards[0].width),
          ) &&
            cards[1].left > cards[0].left &&
            cards[2].left > cards[1].left &&
            near(cards[0].left, box.left) &&
            near(cards[2].right, box.right),
          true,
          "When the narrow rule is inactive, keep three equal columns filling the grid. Do not add an unconditional one-column override.",
        );
      }
    }
  } finally {
    queries.forEach((rule, i) => {
      rule.media.mediaText = original[i];
    });
    grid.getAttribute("style");
    if (oldStyle === null) grid.removeAttribute("style");
    else grid.setAttribute("style", oldStyle);
  }
});
