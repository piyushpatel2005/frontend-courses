test("heading has the requested inline color", () => {
  const heading = document.querySelector("body h1");
  assert.exists(heading, "Keep the supplied heading");
  assert.equal(
    heading.style.color !== "",
    true,
    "Set `color` on the heading's `style` attribute",
  );
  const swatch = document.createElement("span");
  swatch.style.color = heading.style.color;
  document.body.appendChild(swatch);
  try {
    const darkBlue = "rgb(0, 0, 139)";
    assert.equal(
      getComputedStyle(swatch).color,
      darkBlue,
      "Set the inline color to `darkblue`",
    );
    assert.equal(
      getComputedStyle(heading).color,
      darkBlue,
      "The inline color must take effect on the heading",
    );
  } finally {
    swatch.remove();
  }
});
