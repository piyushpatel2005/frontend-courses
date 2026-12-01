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
test("Only the first reading-list item is bold", () => {
  assert.equal(
    uses(".reading-list li:first-child", "font-weight"),
    true,
    "Use `:first-child` to target the first item.",
  );
  const items = document.querySelectorAll(".reading-list li");
  assert.equal(
    getComputedStyle(items[0]).fontWeight,
    "700",
    "Make the first item bold.",
  );
  assert.equal(
    Number(getComputedStyle(items[1]).fontWeight) < 700,
    true,
    "Leave the second item at its normal weight.",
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

test("Focus-state cascade gives the email field a cyan outline", () => {
  assert.equal(
    uses(".email:focus", "outline") || uses(".email:focus", "outline-color"),
    true,
    "Style `.email:focus` in `style.css`.",
  );
  const control = document.querySelector(".email");
  withFocusCascade(control, () => {
    const style = getComputedStyle(control);
    assert.equal(style.outlineWidth, "3px", "Use a `3px` focus outline.");
    assert.equal(style.outlineStyle, "solid", "Use a `solid` focus outline.");
    assert.equal(
      style.outlineColor,
      "rgb(103, 232, 249)",
      "Use the requested focus outline color.",
    );
  });
});
