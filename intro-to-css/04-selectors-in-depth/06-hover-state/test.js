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

// CSSOM checks confirm the selector technique; computed styles check its result.
function rulesFor(selector) {
  const normalize = (value) =>
    value
      .replace(/\s*>\s*/g, ">")
      .replace(/['"]/g, "")
      .trim();
  return Array.from(
    document.querySelectorAll('style[data-intercourses="user-css"]'),
    (node) => node.sheet,
  )
    .filter(Boolean)
    .flatMap((sheet) => {
      try {
        return Array.from(sheet.cssRules);
      } catch {
        return [];
      }
    })
    .filter((rule) =>
      rule.selectorText
        ?.split(",")
        .some((part) => normalize(part) === normalize(selector)),
    );
}
function uses(selector, property) {
  return rulesFor(selector).some((rule) =>
    rule.style.getPropertyValue(property),
  );
}
// Submit has no pointer API. Project the taught terminal :hover selectors through
// the native cascade, preserving their specificity with :not(:root). This is a
// cascade projection, not a synthetic event or a claim that native :hover fired.
// Only authored selectors change temporarily; no answer declarations are added.
function withHoverCascade(element, check) {
  const changed = [];
  function visit(rules) {
    for (const rule of rules) {
      if (rule.selectorText?.includes(":hover")) {
        const selectors = rule.selectorText.split(",");
        const projected = selectors.map((selector) => {
          if (!selector.includes(":hover")) return selector;
          assert.equal(
            /^[\w.#\s>+~\-]+:hover$/.test(selector.trim()),
            true,
            "Use the taught selector ending in `:hover`.",
          );
          const base = selector.trim().slice(0, -6);
          // Project only a selector whose hovered element is this button.
          return element.matches(base)
            ? selector.replace(/:hover$/, ":not(:root)")
            : selector;
        });
        changed.push([rule, rule.selectorText]);
        rule.selectorText = projected.join(",");
      } else if (rule.cssRules) visit(rule.cssRules);
    }
  }
  try {
    for (const node of document.querySelectorAll(
      'style[data-intercourses="user-css"], style:not([data-intercourses])',
    )) {
      if (node.sheet) visit(node.sheet.cssRules);
    }
    check();
  } finally {
    for (const [rule, selector] of changed.reverse())
      rule.selectorText = selector;
  }
}
test("Hover rule darkens the reserve button", () => {
  assert.equal(
    uses(".reserve-button:hover", "background-color") ||
      uses(".reserve-button:hover", "background"),
    true,
    "Style `.reserve-button:hover` in `style.css`.",
  );
  const button = document.querySelector(".reserve-button");
  withHoverCascade(button, () => {
    assert.equal(
      getComputedStyle(button).backgroundColor,
      "rgb(217, 119, 6)",
      "The winning hover background must be `#d97706`.",
    );
  });
});
