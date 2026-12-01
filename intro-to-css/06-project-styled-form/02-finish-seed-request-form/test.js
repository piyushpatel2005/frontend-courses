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
test("Input margin separates it from the button", () => {
  const input = document.querySelector("input");
  const expected =
    parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.75;
  assert.equal(
    parseFloat(getComputedStyle(input).marginBottom),
    expected,
    "Set `input` `margin-bottom` to `.75rem`.",
  );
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

test("Focus-state cascade gives the input a dark-orange outline", () => {
  assert.equal(
    uses("input:focus", "outline") || uses("input:focus", "outline-color"),
    true,
    "Style `input:focus` in `style.css`.",
  );
  const control = document.querySelector("input");
  withFocusCascade(control, () => {
    const style = getComputedStyle(control);
    assert.equal(style.outlineWidth, "3px", "Use a `3px` focus outline.");
    assert.equal(style.outlineStyle, "solid", "Use a `solid` focus outline.");
    assert.equal(
      style.outlineColor,
      "rgb(154, 52, 18)",
      "Use the requested focus outline color.",
    );
  });
});
