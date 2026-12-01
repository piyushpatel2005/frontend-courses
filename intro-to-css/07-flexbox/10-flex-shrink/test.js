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

function withWidths(element, widths, check) {
  const old = element.getAttribute("style");
  try {
    for (const width of widths) {
      element.style.setProperty("width", width + "px", "important");
      check();
    }
  } finally {
    element.getAttribute("style");
    if (old === null) element.removeAttribute("style");
    else element.setAttribute("style", old);
  }
}
async function layoutReady() {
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

test("Cards shrink to fit the available width", async () => {
  await layoutReady();
  expectStyle(".card", "flex-shrink", "1");
  expectStyle(".row", "display", "flex");
  const row = document.querySelector(".row");
  withWidths(row, [320, 400], () => {
    const box = row.getBoundingClientRect(),
      cards = Array.from(row.children, (e) => e.getBoundingClientRect());
    assert.equal(cards.length, 3, "Keep the three supplied cards.");
    assert.equal(
      cards.every(
        (r) =>
          r.width > 0 &&
          Math.abs(r.top - cards[0].top) < 1.5 &&
          Math.abs(r.width - cards[0].width) < 1.5,
      ),
      true,
      "Keep equally sized cards on one line.",
    );
    assert.equal(
      Math.abs(cards[0].left - box.left) < 1.5 &&
        Math.abs(cards[2].right - box.right) < 1.5,
      true,
      "Let the cards shrink to fit the available width.",
    );
  });
});
