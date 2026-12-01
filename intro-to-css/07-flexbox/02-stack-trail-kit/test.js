// Inspect parsed learner CSS, not its spacing or one exact selector spelling.
function declarations(element, property) {
  const values = [];
  function visit(rules) {
    for (const rule of rules) {
      if (rule instanceof CSSMediaRule) {
        if (matchMedia(rule.conditionText).matches) visit(rule.cssRules);
      } else if (
        rule.selectorText &&
        rule.style &&
        element.matches(rule.selectorText)
      ) {
        const value = rule.style.getPropertyValue(property).trim();
        if (value) values.push(value);
      } else if (rule.cssRules) visit(rule.cssRules);
    }
  }
  for (const sheet of Array.from(
    document.querySelectorAll(
      'style[data-intercourses="user-css"], head style:not([data-intercourses])',
    ),
    (node) => node.sheet,
  ).filter(Boolean)) {
    try {
      visit(sheet.cssRules);
    } catch (_) {
      /* External sheets are not learner CSS. */
    }
  }
  return values;
}
function expectProperty(selector, property, value) {
  const element = document.querySelector(selector);
  assert.exists(element, "Keep the supplied `" + selector + "` element.");
  assert.equal(
    declarations(element, property).includes(value),
    true,
    "Set `" + property + ": " + value + "` on `" + selector + "`.",
  );
  assert.equal(
    getComputedStyle(element).getPropertyValue(property).trim(),
    value,
    "Make sure `" +
      property +
      ": " +
      value +
      "` applies to `" +
      selector +
      "`.",
  );
}
function near(a, b) {
  return Math.abs(a - b) < 1.5;
}
function rects(selector) {
  return Array.from(document.querySelector(selector).children, (element) =>
    element.getBoundingClientRect(),
  );
}
async function waitForLayout() {
  const deadline = performance.now() + 1500;
  // Wait for native preview layout, never for the learner's answer.
  while (!(
    innerWidth > 0 && document.body.getBoundingClientRect().height > 0
  )) {
    assert.equal(
      performance.now() < deadline,
      true,
      "The preview must finish layout before checking the column.",
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
test("Lay out the kit cards in an active flex column.", async () => {
  await waitForLayout();
  expectProperty(".kit-row", "display", "flex");
  expectProperty(".kit-row", "flex-direction", "column");
  const row = document.querySelector(".kit-row");
  const cards = rects(".kit-row");
  assert.equal(cards.length, 3, "Keep all three supplied kit cards.");
  assert.equal(
    row.getBoundingClientRect().height > 0 &&
      cards.every((r) => r.width > 0 && r.height > 0),
    true,
    "The kit cards must have visible layout boxes.",
  );
  assert.equal(
    Array.from(row.children).every(
      (card) =>
        !["absolute", "fixed"].includes(getComputedStyle(card).position),
    ),
    true,
    "Keep the cards in the flex layout.",
  );
  assert.equal(
    cards.every(
      (r, i) =>
        i === 0 ||
        (r.top >= cards[i - 1].bottom &&
          r.top > cards[i - 1].top &&
          near(r.left, cards[0].left)),
    ),
    true,
    "Stack the cards from top to bottom.",
  );
});
