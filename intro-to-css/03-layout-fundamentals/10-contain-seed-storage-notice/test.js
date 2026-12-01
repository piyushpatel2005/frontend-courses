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

async function waitForLayout() {
  const deadline = performance.now() + 1500;
  while (!(
    innerWidth > 0 && document.body.getBoundingClientRect().height > 0
  )) {
    if (performance.now() >= deadline)
      throw new Error("Preview layout was not ready; run Submit again.");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

test("Both cards have a 14rem preferred width", async () => {
  await waitForLayout();
  each(".card", (style, element) => {
    const row = element.parentElement;
    const root = document.documentElement;
    const originalRow = row.getAttribute("style");
    const originalRoot = root.getAttribute("style");
    try {
      row.style.maxWidth = "none";
      row.style.flexWrap = "wrap";
      for (const rootSize of [16, 20]) {
        root.style.fontSize = rootSize + "px";
        for (const rowWidth of [600, 800]) {
          row.style.width = rowWidth + "px";
          assert.equal(
            Math.abs(element.getBoundingClientRect().width - rootSize * 14) <
              0.1,
            true,
            "Use a `14rem` width that follows the root font size, not a percentage of the row.",
          );
        }
      }
    } finally {
      row.getAttribute("style");
      root.getAttribute("style");
      if (originalRow === null) row.removeAttribute("style");
      else row.setAttribute("style", originalRow);
      if (originalRoot === null) root.removeAttribute("style");
      else root.setAttribute("style", originalRoot);
    }
  });
});

test("Both cards have a 100% width cap", () => {
  expectStyle(".card", "max-width", "100%");
});

test("Extra content can scroll", () => {
  expectStyle(".card", "overflow-x", "auto");
  expectStyle(".card", "overflow-y", "auto");
});
