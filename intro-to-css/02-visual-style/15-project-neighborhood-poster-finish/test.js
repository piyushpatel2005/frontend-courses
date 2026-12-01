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

test("Poster has a green border on every side", () => {
  for (const side of ["top", "right", "bottom", "left"]) {
    expectStyle(".poster", "border-" + side + "-width", "2px");
    expectStyle(".poster", "border-" + side + "-style", "solid");
    expectStyle(".poster", "border-" + side + "-color", "#537c6d");
  }
});
test("Poster has four rounded corners", () => {
  for (const c of ["top-left", "top-right", "bottom-left", "bottom-right"])
    expectStyle(".poster", "border-" + c + "-radius", "12px");
});
test("Poster has a soft downward shadow", () => {
  expectStyle(".poster", "box-shadow", "0 8px 18px rgb(24 54 42 / 15%)");
});
