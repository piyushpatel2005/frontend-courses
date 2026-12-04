test("head links to style.css", () => {
  const links = Array.from(document.querySelectorAll("head link[rel][href]"));
  const linked = links.some((link) => {
    const href = link.getAttribute("href").trim();
    return (
      link.relList.contains("stylesheet") &&
      (href === "style.css" || href === "./style.css")
    );
  });
  assert.equal(
    linked,
    true,
    'Link to `style.css` in `<head>` with `rel="stylesheet"`',
  );
});

test("style.css gives the page a lavender background", () => {
  const stylesheet = document.querySelector(
    'style[data-intercourses="user-css"]',
  );
  const rules = Array.from(stylesheet?.sheet?.cssRules || []);
  const swatch = document.createElement("div");
  document.body.appendChild(swatch);
  try {
    const lavender = "rgb(230, 230, 250)";
    const rule = rules.find((rule) => {
      if (rule.selectorText?.trim() !== "body") return false;
      swatch.style.backgroundColor =
        rule.style.getPropertyValue("background-color");
      return getComputedStyle(swatch).backgroundColor === lavender;
    });
    assert.exists(
      rule,
      "Set `background-color: lavender` in a `body` rule in `style.css`",
    );
    assert.equal(
      getComputedStyle(document.body).backgroundColor,
      lavender,
      "Make sure the lavender background takes effect",
    );
  } finally {
    swatch.remove();
  }
});
