// Use the real iframe's computed styles; only selector/source lessons inspect CSSOM.
function each(selector, check) {
  const elements = Array.from(document.querySelectorAll(selector));
  assert.equal(
    elements.length > 0,
    true,
    "Keep the supplied `" + selector + "` elements.",
  );
  elements.forEach((element) => check(getComputedStyle(element), element));
}
function valueFor(property, value, target) {
  if (property === "display") return value;
  const probe = document.createElement("span");
  probe.style.cssText = "all: initial; position: absolute; visibility: hidden;";
  if (/^border-.*-width$/.test(property)) probe.style.borderStyle = "solid";
  if (target) probe.style.fontSize = getComputedStyle(target).fontSize;
  probe.style.setProperty(property, value);
  document.body.append(probe);
  try {
    return getComputedStyle(probe).getPropertyValue(property);
  } finally {
    probe.remove();
  }
}
function expectStyle(selector, property, value) {
  each(selector, (style, element) =>
    assert.equal(
      style.getPropertyValue(property),
      valueFor(property, value, element),
      "Set `" + selector + "` `" + property + "` to `" + value + "`.",
    ),
  );
}
function sourceRules(source = "external") {
  const nodes =
    source === "external"
      ? document.querySelectorAll('style[data-intercourses="user-css"]')
      : document.querySelectorAll("head style:not([data-intercourses])");
  return Array.from(nodes).flatMap((node) =>
    Array.from(node.sheet?.cssRules || []),
  );
}
function declaration(selector, property, source = "external") {
  const rules = sourceRules(source).filter(
    (rule) =>
      rule.selectorText
        ?.split(",")
        .map((s) => s.trim())
        .includes(selector) && rule.style.getPropertyValue(property),
  );
  assert.equal(
    rules.length > 0,
    true,
    "Add a `" +
      selector +
      "` rule with `" +
      property +
      "` in " +
      source +
      " CSS.",
  );
  return rules[rules.length - 1].style;
}
function expectDeclared(selector, property, value, source = "external") {
  const style = declaration(selector, property, source);
  assert.equal(
    valueFor(property, style.getPropertyValue(property)),
    valueFor(property, value),
    "Use `" + value + "` for `" + selector + "` `" + property + "`.",
  );
}

// Check relative basis behavior, allowing equivalent CSS spellings.
// Change only a fixture input, never the learner's declaration.
function withRootSizes(check) {
  const root = document.documentElement,
    old = root.getAttribute("style");
  try {
    for (const size of [16, 20]) {
      root.style.setProperty("font-size", size + "px", "important");
      check(size);
    }
  } finally {
    root.getAttribute("style");
    if (old === null) root.removeAttribute("style");
    else root.setAttribute("style", old);
  }
}

test("Every item combines growth shrinkage and relative basis", () => {
  expectStyle(".card", "flex-grow", "1");
  expectStyle(".card", "flex-shrink", "1");
  const cards = Array.from(document.querySelectorAll(".card"));
  assert.equal(cards.length, 3, "Keep all three supplied cards.");
  withRootSizes((size) => {
    for (const card of cards)
      assert.equal(
        Math.abs(parseFloat(getComputedStyle(card).flexBasis) - 9 * size) < 1,
        true,
        "Use a 9rem basis that follows the root font size.",
      );
  });
});
