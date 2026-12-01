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

test("Closed submenu has an authored hiding rule", () => {
  assert.equal(declaration(".submenu", "display").display, "none");
  const d = document.querySelector(".menu-item"),
    old = d.open;
  try {
    d.open = false;
    expectStyle(".submenu", "display", "none");
  } finally {
    d.open = old;
  }
});
test("Open disclosure reveals its links", () => {
  assert.equal(
    declaration(".menu-item[open] .submenu", "display").display,
    "block",
  );
  const d = document.querySelector(".menu-item"),
    old = d.open;
  try {
    d.open = true;
    expectStyle(".submenu", "display", "block");
  } finally {
    d.open = old;
  }
});
// Submit's hidden iframe cannot reliably acquire native focus. This helper checks
// the taught focus-state CSS through the browser's real cascade, without claiming
// a native focus event occurred. Real keyboard interaction is checked in Run.
// No reference declarations are inserted. Only state selectors change temporarily.
function withFocusCascade(element, check) {
  assert.exists(element, "Keep the supplied focusable control.");
  const path = [];
  for (let node = element; node; node = node.parentElement) {
    const index = node.parentElement
      ? Array.from(node.parentElement.children).indexOf(node) + 1
      : 1;
    path.unshift(node.tagName.toLowerCase() + ":nth-child(" + index + ")");
  }
  const target = path.join(" > ");
  const changed = [];
  function visit(rules) {
    for (const rule of rules) {
      if (
        rule.selectorText &&
        /:focus(?:-visible|-within)?\b/.test(rule.selectorText)
      ) {
        const projected = rule.selectorText
          .split(",")
          .map((selector) => {
            if (!/:focus(?:-visible|-within)?\b/.test(selector))
              return selector;
            const match = selector.trim().match(/^(.*):(focus|focus-visible)$/);
            assert.equal(
              Boolean(match),
              true,
              "Use the taught selector ending in `:focus` or `:focus-visible`.",
            );
            const base = match[1];
            assert.equal(
              base.length > 0 && !/[:(),]/.test(base),
              true,
              "Use a plain class, element, or attribute selector before the focus condition.",
            );
            // :not(:root) keeps the state pseudo-class specificity. :where adds no
            // specificity and restricts the projected state to this exact control.
            const condition = element.matches(base) ? target : ":not(*)";
            return base + ":not(:root):where(" + condition + ")";
          })
          .join(",");
        changed.push([rule, rule.selectorText]);
        rule.selectorText = projected;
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
test("Summary focus-visible cascade has a blue outline", () => {
  assert.equal(
    sourceRules().some(
      (rule) =>
        rule.selectorText
          ?.split(",")
          .map((s) => s.trim())
          .includes(".menu-trigger:focus-visible") &&
        (rule.style.outline ||
          rule.style.outlineWidth ||
          rule.style.outlineColor),
    ),
    true,
    "Style the summary focus-visible outline in `style.css`.",
  );
  withFocusCascade(document.querySelector(".menu-trigger"), () => {
    const style = getComputedStyle(document.querySelector(".menu-trigger"));
    assert.equal(style.outlineWidth, "3px");
    assert.equal(style.outlineStyle, "solid");
    assert.equal(style.outlineColor, valueFor("outline-color", "#2563eb"));
  });
});
