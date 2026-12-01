function authoredRules() {
  return Array.from(
    document.querySelectorAll('style[data-intercourses="user-css"]'),
  ).flatMap((node) => Array.from(node.sheet.cssRules));
}
function sourceValue(selector, property, condition) {
  let value = "";
  const scan = (rules) => {
    for (const rule of rules)
      if (
        rule.selectorText
          ?.split(",")
          .map((x) => x.trim())
          .includes(selector)
      )
        value = rule.style.getPropertyValue(property).trim() || value;
  };
  const rules = authoredRules();
  if (condition)
    for (const rule of rules) {
      if (
        rule.conditionText?.replace(/\s/g, "").toLowerCase() ===
        condition.replace(/\s/g, "").toLowerCase()
      )
        scan(rule.cssRules);
    }
  else scan(rules);
  return value;
}
function normalized(property, value) {
  const s = document.createElement("span").style;
  s.setProperty(property, value);
  return s.getPropertyValue(property);
}
function close(a, b) {
  return Math.abs(a - b) < 1.5;
}
function restoreStyle(el, value) {
  el.getAttribute("style");
  if (value === null) el.removeAttribute("style");
  else el.setAttribute("style", value);
}
function withRoots(check) {
  const root = document.documentElement,
    old = root.getAttribute("style");
  try {
    for (const size of [16, 20]) {
      root.style.setProperty("font-size", size + "px", "important");
      check(size);
    }
  } finally {
    restoreStyle(root, old);
  }
}
function withWidths(el, widths, check) {
  const old = el.getAttribute("style");
  try {
    for (const width of widths) {
      el.style.setProperty("width", width + "px", "important");
      check(width);
    }
  } finally {
    restoreStyle(el, old);
  }
}
async function layoutReady() {
  const end = performance.now() + 1500;
  while (!(
    innerWidth > 0 && document.body.getBoundingClientRect().height > 0
  )) {
    assert.equal(performance.now() < end, true, "Wait for the preview layout.");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
function checkColumns(grid, count) {
  assert.exists(grid, "Keep the supplied grid.");
  assert.equal(
    getComputedStyle(grid).display,
    "grid",
    "Keep the supplied Grid layout.",
  );
  const box = grid.getBoundingClientRect(),
    cards = Array.from(grid.children, (e) => e.getBoundingClientRect());
  assert.equal(cards.length, 2, "Keep both supplied cards.");
  if (count === 1)
    assert.equal(
      close(cards[0].left, cards[1].left) &&
        close(cards[0].width, box.width) &&
        close(cards[1].width, box.width) &&
        cards[1].top >= cards[0].bottom,
      true,
      "Stack the cards in one full-width column.",
    );
  else
    assert.equal(
      close(cards[0].top, cards[1].top) &&
        close(cards[0].width, cards[1].width) &&
        cards[1].left > cards[0].left &&
        close(cards[0].left, box.left) &&
        close(cards[1].right, box.right),
      true,
      "Use two equal tracks filling the available width.",
    );
}
// Project only the supplied query's cascade state, not a native viewport.
function withQuery(condition, active, check) {
  const rules = Array.from(
    document.querySelectorAll(
      'style[data-intercourses="user-css"],head style:not([data-intercourses])',
    ),
  ).flatMap((n) => Array.from(n.sheet?.cssRules || []));
  const media = rules.filter((r) => r instanceof CSSMediaRule);
  assert.equal(media.length > 0, true, "Keep the supplied media query.");
  const norm = (s) => s.replace(/\s/g, "").toLowerCase();
  assert.equal(
    media.every((r) => norm(r.conditionText) === norm(condition)),
    true,
    "Keep only the supplied width query for this exercise.",
  );
  const old = media.map((r) => r.media.mediaText);
  try {
    media.forEach((r) => {
      r.media.mediaText = active ? "all" : "not all";
    });
    check();
  } finally {
    media.forEach((r, i) => {
      r.media.mediaText = old[i];
    });
  }
}
function checkCap(selector, rem) {
  const el = document.querySelector(selector);
  assert.exists(el, "Keep the profile sheet.");
  withRoots((size) =>
    withWidths(el.parentElement, [320, 1000], (width) => {
      assert.equal(
        close(parseFloat(getComputedStyle(el).maxWidth), rem * size),
        true,
        "Use the requested root-relative width cap.",
      );
      assert.equal(
        close(el.getBoundingClientRect().width, Math.min(width, rem * size)),
        true,
        "Cap the sheet while still allowing it to shrink.",
      );
    }),
  );
}
function checkTransition(property, seconds) {
  const raw = sourceValue("button", "transition"),
    s = document.createElement("span").style;
  s.transition = raw;
  assert.equal(
    s.transitionProperty,
    property,
    "Name only the requested transition property.",
  );
  assert.equal(
    parseFloat(s.transitionDuration) /
      (s.transitionDuration.endsWith("ms") ? 1000 : 1),
    seconds,
    "Use the requested duration.",
  );
  assert.equal(s.transitionTimingFunction, "ease", "Use ease timing.");
  const actual = getComputedStyle(document.querySelector("button"));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    assert.equal(
      actual.transitionProperty,
      "none",
      "Keep the supplied reduced-motion transition override.",
    );
    assert.equal(actual.transitionDuration, "0s");
  } else {
    assert.equal(actual.transitionProperty, property);
    assert.equal(actual.transitionDuration, seconds + "s");
    assert.equal(actual.transitionTimingFunction, "ease");
  }
}
function checkAccent() {
  assert.equal(
    sourceValue(":root", "--accent").length > 0,
    true,
    "Define the shared accent on :root.",
  );
  const probe = document.createElement("span");
  probe.style.color = getComputedStyle(
    document.documentElement,
  ).getPropertyValue("--accent");
  document.body.append(probe);
  try {
    assert.equal(
      getComputedStyle(probe).color,
      "rgb(231, 111, 81)",
      "Use the requested accent color.",
    );
    assert.equal(
      getComputedStyle(document.querySelector(".field-note")).borderLeftColor,
      "rgb(231, 111, 81)",
      "Let the shared color reach the card border.",
    );
  } finally {
    probe.remove();
  }
}

function supplyValue(prop, conditional) {
  let value = "";
  for (const rule of authoredRules()) {
    const rules = conditional
      ? rule instanceof CSSSupportsRule &&
        rule.conditionText.replace(/\s/g, "") === "(display:grid)"
        ? Array.from(rule.cssRules)
        : []
      : [rule];
    for (const r of rules)
      if (r.selectorText === ".supplies")
        value = r.style.getPropertyValue(prop) || value;
  }
  return value;
}
function withoutEnhancement(check) {
  const edits = [];
  for (const n of document.querySelectorAll(
    'style[data-intercourses="user-css"],head style:not([data-intercourses])',
  )) {
    const sheet = n.sheet;
    if (!sheet) continue;
    Array.from(sheet.cssRules).forEach((r, i) => {
      if (r instanceof CSSSupportsRule) {
        assert.equal(
          r.conditionText.replace(/\s/g, ""),
          "(display:grid)",
          "Keep the supplied feature-query pattern.",
        );
        edits.push({ sheet, i, text: r.cssText });
      }
    });
  }
  try {
    for (const e of edits) {
      e.sheet.deleteRule(e.i);
      e.sheet.insertRule(
        e.text.replace(
          /^@supports[^\{]+/,
          "@supports (display: not-a-display-value) ",
        ),
        e.i,
      );
    }
    check();
  } finally {
    for (const e of edits) {
      e.sheet.deleteRule(e.i);
      e.sheet.insertRule(e.text, e.i);
    }
  }
}
test("Keep an explicit usable block fallback", () => {
  assert.equal(supplyValue("display", false), "block");
  withoutEnhancement(() =>
    assert.equal(
      getComputedStyle(document.querySelector(".supplies")).display,
      "block",
      "Keep a usable block fallback when the enhancement is absent.",
    ),
  );
});
test("Enable Grid inside the feature query", () => {
  assert.equal(supplyValue("display", true), "grid");
  assert.equal(
    getComputedStyle(document.querySelector(".supplies")).display,
    "grid",
  );
});
test("Define equal shrinkable tracks in the enhancement", async () => {
  await layoutReady();
  const value = normalized("grid-template-columns", "repeat(2,minmax(0,1fr))");
  assert.equal(supplyValue("grid-template-columns", true), value);
  const grid = document.querySelector(".supplies");
  if (getComputedStyle(grid).display === "grid")
    withWidths(grid, [320, 640], () => checkColumns(grid, 2));
  else
    assert.equal(
      getComputedStyle(grid).gridTemplateColumns,
      value,
      "Make the conditional track value apply independently of enabling Grid.",
    );
});
